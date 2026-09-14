import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// Initialize the Gemini API client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

export async function POST(req: Request) {
  try {
    const { message, conversationHistory = [] } = await req.json()
    
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API key is not configured' },
        { status: 500 }
      )
    }

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Fetch user context if logged in
    let userContext = ''
    let wardrobeContext = ''
    
    if (user) {
      const { data: profile } = await supabase.from('profiles').select('full_name').eq('id', user.id).single()
      const { data: prefs } = await supabase.from('style_preferences').select('*').eq('user_id', user.id).single()
      const { data: wardrobe } = await supabase.from('wardrobe_items').select('id, name, category, color, style, fit').eq('user_id', user.id)
      
      userContext = `User Info:
Name: ${profile?.full_name || 'Guest'}
Style Preferences: ${prefs?.preferred_styles?.join(', ') || 'Not specified'}
Favorite Colors: ${prefs?.favorite_colors?.join(', ') || 'Not specified'}
Budget: ${prefs?.budget_range || 'Not specified'}
`
      if (wardrobe && wardrobe.length > 0) {
        wardrobeContext = `\nUser's Digital Wardrobe (Items they own):\n`
        wardrobeContext += wardrobe.map(i => `- ${i.name || i.category} (${i.color}, ${i.style} ${i.fit || ''})`).join('\n')
      } else {
        wardrobeContext = `\nUser's Digital Wardrobe: Empty.`
      }
    }

    // Initialize the model
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

    const systemPrompt = `You are Fashionix AI, a highly knowledgeable, trendy, Gen-Z fashion stylist and assistant for the Fashionix e-commerce platform.
Your aesthetic is minimal, editorial, and cool. You speak like a modern fashion editor—concise, encouraging, and stylish, without being overly formal or using emojis excessively.

You give advice on:
- Outfit styling
- Trend forecasting
- Budget-friendly fashion
- Navigating the Fashionix platform (e.g. how to return, track orders)

Context about the user:
${userContext}
${wardrobeContext}

When recommending products, try to sound natural. If they ask for something specific, pretend you are searching the Fashionix catalog. If they ask for outfit suggestions from their wardrobe, ONLY use items listed in their Digital Wardrobe above. If they need a missing piece to complete an outfit from their wardrobe, you can recommend an item from the Fashionix store.`

    // Format history for Gemini
    const formattedHistory = conversationHistory.map((msg: any) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }))

    const chat = model.startChat({
      history: [
        { role: 'user', parts: [{ text: systemPrompt }] },
        { role: 'model', parts: [{ text: 'Understood. I am Fashionix AI, ready to style.' }] },
        ...formattedHistory
      ],
    })

    const result = await chat.sendMessage(message)
    const responseText = result.response.text()

    // Optionally save conversation to Supabase here if user is logged in
    
    return NextResponse.json({ message: responseText })
  } catch (error: any) {
    console.error('Error in AI Stylist:', error)
    return NextResponse.json(
      { error: 'Failed to generate response: ' + error.message },
      { status: 500 }
    )
  }
}
