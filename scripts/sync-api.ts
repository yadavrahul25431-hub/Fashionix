import { createClient } from '@supabase/supabase-js'
import * as dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local")
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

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

const mapCategory = (platziCategory: string) => {
  const name = platziCategory.toLowerCase()
  if (name.includes('clothes') || name.includes('shirt') || name.includes('pant') || name.includes('jacket')) return 'Outerwear'
  if (name.includes('shoe')) return 'Footwear'
  if (name.includes('furniture') || name.includes('electronics')) return null
  return 'Other'
}

async function sync() {
  console.log("Fetching products from Platzi API...")
  
  try {
    const response = await fetch('https://api.escuelajs.co/api/v1/products')
    
    if (!response.ok) {
      throw new Error(`Failed to fetch from Platzi API: ${response.status}`)
    }

    const products: PlatziProduct[] = await response.json()
    console.log(`Received ${products.length} products.`)

    const normalizedProducts = []
    
    for (const p of products) {
      const category = mapCategory(p.category.name)
      if (!category) continue

      const validImages = p.images.map((img: string) => {
        try {
          if (img.startsWith('[') && img.endsWith(']')) {
             return JSON.parse(img)[0]
          }
          return img
        } catch {
          return img
        }
      }).filter((img: string) => img && img.startsWith('http'))

      if (validImages.length === 0) continue

      const slug = p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + p.id

      normalizedProducts.push({
        name: p.title,
        slug: slug,
        description: p.description,
        price: p.price * 80,
        category: category,
        brand: 'PLATZI STORE',
        images: validImages,
        stock: 50,
        rating: parseFloat((Math.random() * 1.5 + 3.5).toFixed(1)),
        is_new: true,
        external_id: p.id.toString(),
        source: 'platzi',
        source_url: `https://api.escuelajs.co/api/v1/products/${p.id}`,
        synced_at: new Date().toISOString()
      })
    }

    console.log(`Normalized ${normalizedProducts.length} fashion products.`)

    const { data, error } = await supabase
      .from('products')
      .upsert(normalizedProducts, { 
        onConflict: 'external_id,source',
        ignoreDuplicates: false 
      })
      .select()

    if (error) {
      throw error
    }

    console.log(`Successfully synced ${data?.length || 0} products into Supabase!`)
  } catch (err) {
    console.error("Sync failed:", err)
  }
}

sync()
