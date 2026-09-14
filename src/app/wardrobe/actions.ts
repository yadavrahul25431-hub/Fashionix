'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { v4 as uuidv4 } from 'uuid'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

export async function uploadWardrobeItem(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  const file = formData.get('image') as File
  if (!file) {
    return { error: 'No image provided' }
  }

  // 1. Upload to Supabase Storage
  const fileExt = file.name.split('.').pop()
  const fileName = `${user.id}/${uuidv4()}.${fileExt}`
  
  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('wardrobe-images')
    .upload(fileName, file)

  if (uploadError) {
    console.error("Storage upload error:", uploadError)
    return { error: 'Failed to upload image. Make sure the wardrobe-images bucket exists.' }
  }

  const { data: { publicUrl } } = supabase.storage
    .from('wardrobe-images')
    .getPublicUrl(fileName)

  // 2. Analyze with Gemini
  try {
    const arrayBuffer = await file.arrayBuffer()
    const base64Data = Buffer.from(arrayBuffer).toString('base64')
    
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })
    
    const prompt = `Analyze this clothing item. Return ONLY a valid JSON object (no markdown formatting, no code blocks) with the following structure:
    {
      "name": "A short, descriptive name (e.g. Black Oversized Tee)",
      "category": "Main category (e.g. T-Shirts, Jeans, Jackets, Sneakers, Accessories)",
      "subcategory": "More specific (e.g. Graphic Tee, Denim Jacket)",
      "color": "Dominant color",
      "secondary_color": "Secondary color or null",
      "pattern": "Pattern (e.g. Solid, Striped, Plaid) or null",
      "material": "Likely material (e.g. Cotton, Leather, Denim) or null",
      "style": "Overall aesthetic (e.g. Streetwear, Minimal, Vintage, Y2K)",
      "fit": "Fit type (e.g. Oversized, Slim, Regular) or null",
      "season": "Best season (e.g. Summer, Winter, All-season)",
      "formality": "Formality level (e.g. Casual, Formal, Smart Casual)",
      "ai_confidence": a number from 0 to 1 representing confidence
    }`

    const imageParts = [
      {
        inlineData: {
          data: base64Data,
          mimeType: file.type
        }
      }
    ]

    const result = await model.generateContent([prompt, ...imageParts])
    const response = await result.response
    const text = response.text()
    
    // Clean up potential markdown blocks from AI response
    const cleanJsonText = text.replace(/```json/g, '').replace(/```/g, '').trim()
    const metadata = JSON.parse(cleanJsonText)

    // 3. Save to database
    const { error: dbError } = await supabase
      .from('wardrobe_items')
      .insert({
        user_id: user.id,
        image_path: uploadData.path,
        image_url: publicUrl,
        ...metadata
      })

    if (dbError) {
      console.error("Database insert error:", dbError)
      return { error: 'Failed to save item details' }
    }

  } catch (err) {
    console.error("Gemini or JSON parse error:", err)
    // Fallback if AI fails, still save the image
    const { error: fallbackDbError } = await supabase
      .from('wardrobe_items')
      .insert({
        user_id: user.id,
        image_path: uploadData.path,
        image_url: publicUrl,
        name: 'Unknown Item',
        category: 'Other',
        style: 'Casual'
      })

    if (fallbackDbError) {
      console.error("Fallback DB insert error:", fallbackDbError)
      return { error: `Failed to save item. Database error: ${fallbackDbError.message}` }
    }
  }

  revalidatePath('/wardrobe')
  redirect('/wardrobe')
}

export async function deleteWardrobeItem(id: string, imagePath: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return { error: 'Unauthorized' }

  // Delete from storage
  await supabase.storage.from('wardrobe-images').remove([imagePath])

  // Delete from DB
  await supabase.from('wardrobe_items').delete().eq('id', id).eq('user_id', user.id)

  revalidatePath('/wardrobe')
}

export async function saveOutfit(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return { error: 'Unauthorized' }

  const name = formData.get('name') as string
  const occasion = formData.get('occasion') as string
  const style = formData.get('style') as string
  const itemIds = JSON.parse(formData.get('itemIds') as string)
  const aiDescription = formData.get('aiDescription') as string

  const { error } = await supabase
    .from('saved_outfits')
    .insert({
      user_id: user.id,
      name,
      occasion,
      style,
      item_ids: itemIds,
      ai_description: aiDescription
    })

  if (error) {
    console.error(error)
    return { error: error.message }
  }

  revalidatePath('/wardrobe/outfits')
  redirect('/wardrobe/outfits')
}

export async function generateOutfit(occasion: string, vibe: string, weather: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return { error: 'Unauthorized' }

  // 1. Fetch user's wardrobe items
  const { data: wardrobeItems } = await supabase
    .from('wardrobe_items')
    .select('*')
    .eq('user_id', user.id)

  if (!wardrobeItems || wardrobeItems.length === 0) {
    return { error: 'Your wardrobe is empty. Upload some items first.' }
  }

  // 2. Fetch top 10 products from Fashionix store to use as potential "complete the look" suggestions
  const { data: storeProducts } = await supabase
    .from('products')
    .select('id, name, category, price, images')
    .limit(20)

  // 3. Prepare AI Prompt
  const wardrobeContext = wardrobeItems.map(item => (
    `ID: ${item.id} | Name: ${item.name || 'Item'} | Category: ${item.category} | Color: ${item.color} | Style: ${item.style} | Fit: ${item.fit}`
  )).join('\n')

  const storeContext = (storeProducts || []).map(p => (
    `ID: ${p.id} | Name: ${p.name} | Category: ${p.category} | Price: ${p.price}`
  )).join('\n')

  const prompt = `You are an expert personal stylist. The user wants an outfit for the following context:
Occasion: ${occasion || 'Any'}
Vibe: ${vibe || 'Any'}
Weather: ${weather || 'Any'}

Here is the user's wardrobe:
${wardrobeContext}

Here are some items from the Fashionix store that you can recommend ONLY IF the user's wardrobe is missing a key piece to complete the outfit:
${storeContext}

Task:
1. Build ONE cohesive outfit using ONLY items from the user's wardrobe.
2. If the outfit feels incomplete (e.g. missing a jacket for winter, or missing shoes), you may recommend ONE item from the Fashionix store to complete it. Do not invent products.
3. Explain why the outfit works.

Return the response ONLY as a valid JSON object matching this structure (no markdown formatting):
{
  "outfit_name": "Catchy name for the look",
  "explanation": "Why this combination works",
  "wardrobe_item_ids": ["id1", "id2"],
  "missing_gap": "Description of what's missing, or null if complete",
  "suggested_store_product_id": "id of the suggested store product, or null"
}`

  try {
    const apiKey = process.env.GEMINI_API_KEY || ''
    console.log("Using API Key length:", apiKey.length, "Starts with:", apiKey.substring(0, 5))
    const localGenAI = new GoogleGenerativeAI(apiKey)
    const model = localGenAI.getGenerativeModel({ model: "gemini-2.5-flash" })
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    const cleanJsonText = text.replace(/```json/g, '').replace(/```/g, '').trim()
    const outfitResult = JSON.parse(cleanJsonText)
    
    return { data: outfitResult }
  } catch (err: any) {
    console.error("Outfit generation error:", err)
    return { error: 'Failed to generate outfit: ' + err.message }
  }
}
