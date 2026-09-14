import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface PlatziProduct {
  id: number
  title: string
  price: number
  description: string
  images: string[]
  category: {
    id: number
    name: string
    image: string
  }
}

// Map Platzi categories to Fashionix categories
const mapCategory = (platziCategory: string) => {
  const name = platziCategory.toLowerCase()
  if (name.includes('clothes') || name.includes('shirt') || name.includes('pant') || name.includes('jacket')) return 'Outerwear'
  if (name.includes('shoe')) return 'Footwear'
  if (name.includes('furniture') || name.includes('electronics')) return null // Skip non-fashion items
  return 'Other'
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')

    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error("Missing Supabase configuration")
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    // 1. Fetch products from Platzi API
    console.log("Fetching products from Platzi API...")
    const response = await fetch('https://api.escuelajs.co/api/v1/products')
    
    if (!response.ok) {
      throw new Error(`Failed to fetch from Platzi API: ${response.status}`)
    }

    const products: PlatziProduct[] = await response.json()
    console.log(`Received ${products.length} products.`)

    // 2. Normalize data
    const normalizedProducts = []
    
    for (const p of products) {
      const category = mapCategory(p.category.name)
      
      // Filter out non-fashion items
      if (!category) continue

      // Filter invalid images
      const validImages = p.images.map(img => {
        // Platzi sometimes wraps URLs in brackets and quotes like ["https://..."]
        try {
          if (img.startsWith('[') && img.endsWith(']')) {
             return JSON.parse(img)[0]
          }
          return img
        } catch {
          return img
        }
      }).filter(img => img && img.startsWith('http'))

      if (validImages.length === 0) continue

      // Basic slugification
      const slug = p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + p.id

      normalizedProducts.push({
        name: p.title,
        slug: slug,
        description: p.description,
        price: p.price * 80, // Convert roughly USD to INR
        category: category,
        brand: 'PLATZI STORE',
        images: validImages,
        stock: 50,
        rating: (Math.random() * 1.5 + 3.5).toFixed(1), // Random rating between 3.5 and 5.0
        is_new: true,
        external_id: p.id.toString(),
        source: 'platzi',
        source_url: `https://api.escuelajs.co/api/v1/products/${p.id}`,
        synced_at: new Date().toISOString()
      })
    }

    console.log(`Normalized ${normalizedProducts.length} fashion products.`)

    // 3. Upsert into Supabase
    const { data, error } = await supabase
      .from('products')
      .upsert(normalizedProducts, { 
        onConflict: 'external_id,source',
        ignoreDuplicates: false 
      })
      .select()

    if (error) {
      console.error("Supabase error:", error)
      throw error
    }

    return new Response(
      JSON.stringify({ 
        message: 'Sync completed successfully', 
        syncedCount: data?.length || 0 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    )
  } catch (error: any) {
    console.error("Sync failed:", error.message)
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      },
    )
  }
})
