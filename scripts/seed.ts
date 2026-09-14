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

const products = [
  {
    name: 'Oversized Vintage Blazer',
    slug: 'oversized-vintage-blazer',
    description: 'A masterpiece of proportion and tailoring. This oversized vintage-inspired blazer features exaggerated shoulders, a relaxed body, and premium wool-blend construction. Perfect for layering over a minimal slip dress or pairing with baggy denim for that effortless model-off-duty look.',
    price: 4500,
    original_price: 5999,
    category: 'Outerwear',
    subcategory: 'Blazers',
    brand: 'FASHIONIX ARCHIVE',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Oatmeal', 'Navy'],
    images: [
      'https://images.unsplash.com/photo-1591559304252-7104b2b2b1fa?w=1000',
      'https://images.unsplash.com/photo-1550614000-4b95d4ebf0b8?w=1000'
    ],
    stock: 50,
    rating: 4.8,
    tags: ['Minimal', 'Vintage', 'Outerwear'],
    is_featured: true,
    is_trending: true,
    is_new: true,
  },
  {
    name: 'Parachute Cargo Pants',
    slug: 'parachute-cargo-pants',
    description: 'The ultimate Y2K revival piece. These ultra-lightweight parachute pants feature adjustable bungee cords at the waist and ankles for a customizable fit. Baggy, comfortable, and effortlessly cool.',
    price: 3200,
    original_price: 0,
    category: 'Bottoms',
    subcategory: 'Pants',
    brand: 'ESSENTIALS',
    sizes: ['S', 'M', 'L'],
    colors: ['Olive', 'Black', 'Stone'],
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1000'
    ],
    stock: 120,
    rating: 4.5,
    tags: ['Streetwear', 'Y2K', 'Casual'],
    is_featured: false,
    is_trending: true,
    is_new: false,
  },
  {
    name: 'Chunky Sole Loafers',
    slug: 'chunky-sole-loafers',
    description: 'Elevate your everyday uniform. These loafers combine a classic penny loafer upper with an aggressive, chunky rubber lug sole. Handcrafted from premium polished leather.',
    price: 2800,
    original_price: 3500,
    category: 'Footwear',
    subcategory: 'Shoes',
    brand: 'FOOTWEAR CO.',
    sizes: ['37', '38', '39', '40', '41'],
    colors: ['Black'],
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000'
    ],
    stock: 45,
    rating: 4.9,
    tags: ['Minimal', 'Old Money', 'Academia'],
    is_featured: true,
    is_trending: false,
    is_new: true,
  },
  {
    name: 'Ribbed Knit Maxi Dress',
    slug: 'ribbed-knit-maxi-dress',
    description: 'A second-skin fit that moves with you. This ribbed knit maxi dress features a flattering square neckline and a dramatic side slit. Minimalist perfection.',
    price: 2100,
    original_price: 0,
    category: 'Dresses',
    subcategory: 'Maxi',
    brand: 'BASICS PLUS',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Mocha', 'Black', 'Cream'],
    images: [
      'https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=1000'
    ],
    stock: 80,
    rating: 4.7,
    tags: ['Minimal', 'Casual', 'Evening'],
    is_featured: false,
    is_trending: true,
    is_new: false,
  },
  {
    name: 'Washed Motorcross Jacket',
    slug: 'washed-motorcross-jacket',
    description: 'Heavyweight vegan leather treated with a special vintage wash process to look like it has survived decades of wear. Features authentic racing paneled details and chunky hardware.',
    price: 6500,
    original_price: 8000,
    category: 'Outerwear',
    subcategory: 'Jackets',
    brand: 'REBEL',
    sizes: ['M', 'L', 'XL'],
    colors: ['Vintage Black/Red'],
    images: [
      'https://images.unsplash.com/photo-1520975954732-57dd22299614?w=1000'
    ],
    stock: 20,
    rating: 4.9,
    tags: ['Streetwear', 'Y2K', 'Outerwear'],
    is_featured: true,
    is_trending: true,
    is_new: true,
  }
]

async function seed() {
  console.log("Seeding products to Supabase...")
  
  for (const product of products) {
    const { data, error } = await supabase
      .from('products')
      .upsert(product, { onConflict: 'slug' })
      .select()

    if (error) {
      console.error(`Error inserting ${product.name}:`, error)
    } else {
      console.log(`Successfully inserted: ${product.name}`)
    }
  }

  console.log("Seeding complete!")
}

seed()
