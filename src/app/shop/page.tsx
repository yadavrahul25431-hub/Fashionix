import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { SlidersHorizontal } from 'lucide-react'

// Dummy data for when Supabase is empty
const DUMMY_PRODUCTS = [
  {
    id: '1',
    name: 'Oversized Vintage Blazer',
    slug: 'oversized-vintage-blazer',
    price: 4500,
    original_price: 5999,
    brand: 'FASHIONIX ARCHIVE',
    images: ['https://images.unsplash.com/photo-1591559304252-7104b2b2b1fa?w=600'],
    is_new: true,
  },
  {
    id: '2',
    name: 'Parachute Cargo Pants',
    slug: 'parachute-cargo-pants',
    price: 3200,
    original_price: null,
    brand: 'ESSENTIALS',
    images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600'],
    is_new: false,
  },
  {
    id: '3',
    name: 'Chunky Sole Loafers',
    slug: 'chunky-sole-loafers',
    price: 2800,
    original_price: null,
    brand: 'FOOTWEAR CO.',
    images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600'],
    is_new: true,
  }
]

export default async function ShopPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const supabase = await createClient()
  
  const page = typeof searchParams.page === 'string' ? parseInt(searchParams.page) : 1
  const limit = 20
  const from = (page - 1) * limit
  const to = from + limit - 1
  
  let query = supabase.from('products').select('*', { count: 'exact' })
  
  // Search
  const q = searchParams.q as string
  if (q) {
    query = query.or(`name.ilike.%${q}%,description.ilike.%${q}%,brand.ilike.%${q}%`)
  }

  // Category
  const category = searchParams.category as string
  if (category && category !== 'all') {
    query = query.eq('category', category)
  }

  // Vibe (Tags)
  const vibe = searchParams.vibe as string
  if (vibe) {
    query = query.contains('tags', [vibe])
  }

  // Price range
  const priceRange = searchParams.price as string
  if (priceRange === 'under-2000') query = query.lt('price', 2000)
  if (priceRange === '2000-5000') {
    query = query.gte('price', 2000).lte('price', 5000)
  }
  if (priceRange === 'over-5000') query = query.gt('price', 5000)

  // Sort
  const sort = searchParams.sort as string
  if (sort === 'newest') query = query.order('created_at', { ascending: false })
  else if (sort === 'price-asc') query = query.order('price', { ascending: true })
  else if (sort === 'price-desc') query = query.order('price', { ascending: false })
  else query = query.order('is_featured', { ascending: false }) // default recommended

  // Pagination
  query = query.range(from, to)
  
  const { data: products, count } = await query

  const displayProducts = products && products.length > 0 ? products : DUMMY_PRODUCTS
  const totalPages = count ? Math.ceil(count / limit) : 1

  return (
    <>
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8">
          <div>
            <h1 className="font-editorial text-4xl sm:text-5xl">Shop Collection</h1>
            <p className="mt-2 text-[var(--color-foreground-muted)]">
              {q ? `Search results for "${q}"` : category ? `Category: ${category}` : vibe ? `Vibe: ${vibe}` : 'All products'}
            </p>
          </div>
          
          <div className="mt-6 flex items-center md:mt-0">
            <button className="flex items-center text-sm font-medium hover:text-[var(--color-foreground-muted)] transition-colors hidden lg:flex">
              <SlidersHorizontal className="mr-2 h-4 w-4" /> Filters
            </button>
            <form className="ml-0 lg:ml-6 border-none lg:border-l border-[var(--color-border)] lg:pl-6 flex items-center gap-4">
              {/* Keep other params */}
              {q && <input type="hidden" name="q" value={q} />}
              {category && <input type="hidden" name="category" value={category} />}
              
              <input 
                type="text" 
                name="q" 
                placeholder="Search products..." 
                defaultValue={q || ''}
                className="text-sm border border-[var(--color-border)] rounded-full px-4 py-2 focus:outline-none focus:border-black"
              />
              <select 
                name="sort" 
                defaultValue={sort || ''}
                className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
              >
                <option value="">Sort by: Recommended</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <button type="submit" className="px-3 py-1 bg-black text-white text-xs font-medium rounded-full hover:bg-[var(--color-accent)] hover:text-black transition-colors">
                Apply
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar Filters */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-8">
              <div>
                <h3 className="font-semibold mb-4">Categories</h3>
                <ul className="space-y-3 text-sm text-[var(--color-foreground-muted)]">
                  <li><a href="/shop?category=all" className={`${!category || category === 'all' ? 'text-[var(--color-foreground)] font-medium' : 'hover:text-[var(--color-foreground)] transition-colors'}`}>All Clothing</a></li>
                  <li><a href="/shop?category=Outerwear" className={`${category === 'Outerwear' ? 'text-[var(--color-foreground)] font-medium' : 'hover:text-[var(--color-foreground)] transition-colors'}`}>Outerwear</a></li>
                  <li><a href="/shop?category=Footwear" className={`${category === 'Footwear' ? 'text-[var(--color-foreground)] font-medium' : 'hover:text-[var(--color-foreground)] transition-colors'}`}>Footwear</a></li>
                  <li><a href="/shop?category=Other" className={`${category === 'Other' ? 'text-[var(--color-foreground)] font-medium' : 'hover:text-[var(--color-foreground)] transition-colors'}`}>Other</a></li>
                </ul>
              </div>
              
              <form action="/shop" method="GET">
                {q && <input type="hidden" name="q" value={q} />}
                {category && <input type="hidden" name="category" value={category} />}
                {sort && <input type="hidden" name="sort" value={sort} />}
                
                <h3 className="font-semibold mb-4 flex items-center justify-between">
                  Price Range
                  <button type="submit" className="px-2 py-1 bg-black text-white text-[10px] uppercase font-bold rounded-full hover:bg-[var(--color-accent)] hover:text-black transition-colors">
                    Apply
                  </button>
                </h3>
                <ul className="space-y-3 text-sm text-[var(--color-foreground-muted)]">
                  <li className="flex items-center">
                    <input type="radio" name="price" value="under-2000" defaultChecked={priceRange === 'under-2000'} className="mr-3 rounded-full border-gray-300 text-black focus:ring-black accent-black cursor-pointer" />
                    Under ₹2000
                  </li>
                  <li className="flex items-center">
                    <input type="radio" name="price" value="2000-5000" defaultChecked={priceRange === '2000-5000'} className="mr-3 rounded-full border-gray-300 text-black focus:ring-black accent-black cursor-pointer" />
                    ₹2000 - ₹5000
                  </li>
                  <li className="flex items-center">
                    <input type="radio" name="price" value="over-5000" defaultChecked={priceRange === 'over-5000'} className="mr-3 rounded-full border-gray-300 text-black focus:ring-black accent-black cursor-pointer" />
                    Over ₹5000
                  </li>
                  {priceRange && (
                    <li className="pt-2">
                      <a href={`/shop?category=${category || 'all'}${q ? `&q=${q}` : ''}`} className="text-xs underline text-black">Clear Price Filter</a>
                    </li>
                  )}
                </ul>
              </form>

              <div>
                <h3 className="font-semibold mb-4">Vibe</h3>
                <div className="flex flex-wrap gap-2">
                  {['Streetwear', 'Y2K', 'Minimal', 'Old Money', 'Casual'].map((v) => (
                    <a key={v} href={`/shop?vibe=${v}`} className={`rounded-full border ${vibe === v ? 'border-black bg-black text-white' : 'border-[var(--color-border)] hover:border-black'} px-3 py-1 text-xs transition-colors`}>
                      {v}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:gap-x-8">
              {displayProducts.map((product) => (
                <ProductCard key={product.id} product={product as any} />
              ))}
            </div>
            
            {/* Empty State */}
            {displayProducts.length === 0 && (
              <div className="py-24 text-center">
                <h3 className="font-editorial text-2xl">Nothing matched that criteria.</h3>
                <p className="mt-2 text-[var(--color-foreground-muted)]">Try adjusting your filters or search terms.</p>
                <a href="/shop" className="inline-block mt-4 px-6 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-[var(--color-accent)] hover:text-black transition-colors">
                  Clear All Filters
                </a>
              </div>
            )}

            {/* Pagination */}
            {displayProducts.length > 0 && totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center border-t border-[var(--color-border)] pt-8">
                <div className="flex gap-2">
                  {page > 1 && (
                    <a href={`/shop?page=${page - 1}${q ? `&q=${q}` : ''}${category ? `&category=${category}` : ''}`} className="px-4 py-2 border border-[var(--color-border)] rounded-md text-sm hover:border-black transition-colors">
                      Previous
                    </a>
                  )}
                  <span className="px-4 py-2 text-sm text-[var(--color-foreground-muted)]">
                    Page {page} of {totalPages}
                  </span>
                  {page < totalPages && (
                    <a href={`/shop?page=${page + 1}${q ? `&q=${q}` : ''}${category ? `&category=${category}` : ''}`} className="px-4 py-2 border border-[var(--color-border)] rounded-md text-sm hover:border-black transition-colors">
                      Next
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  )
}

