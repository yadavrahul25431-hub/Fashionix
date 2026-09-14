import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Sparkles, Truck, RotateCcw, ShieldCheck } from 'lucide-react'
import { notFound } from 'next/navigation'
import { addToCart, addToWishlist } from './actions'
import { SubmitButton } from '@/components/submit-button'
import { ProductReviews } from '@/components/product-reviews'

// Dummy fallback
const getDummyProduct = (slug: string) => ({
  id: '1',
  name: 'Oversized Vintage Blazer',
  slug,
  price: 4500,
  original_price: 5999,
  brand: 'FASHIONIX ARCHIVE',
  description: 'A masterpiece of proportion and tailoring. This oversized vintage-inspired blazer features exaggerated shoulders, a relaxed body, and premium wool-blend construction. Perfect for layering over a minimal slip dress or pairing with baggy denim for that effortless model-off-duty look.',
  images: [
    'https://images.unsplash.com/photo-1591559304252-7104b2b2b1fa?w=1000',
    'https://images.unsplash.com/photo-1550614000-4b95d4ebf0b8?w=1000'
  ],
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  colors: ['Black', 'Oatmeal', 'Navy'],
  is_new: true,
})

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const supabase = await createClient()
  
  const { data: product } = await supabase
    .from('products')
    .select(`
      *,
      reviews (
        id,
        rating,
        review,
        created_at,
        profiles (
          full_name
        )
      )
    `)
    .eq('slug', params.slug)
    .single()

  const displayProduct = product || getDummyProduct(params.slug)
  
  // If it's a dummy product, ensure reviews array exists
  const reviews = displayProduct.reviews || []

  if (!displayProduct) {
    notFound()
  }

  const hasDiscount = displayProduct.original_price && displayProduct.original_price > displayProduct.price

  return (
    <>
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-[var(--color-foreground-muted)]">
          <Link href="/" className="hover:text-black">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/shop" className="hover:text-black">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-black font-medium">{displayProduct.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Image Gallery */}
          <div className="w-full lg:w-3/5">
            <div className="grid grid-cols-2 gap-4">
              {displayProduct.images.map((img: string, i: number) => (
                <div key={i} className={`relative bg-[var(--color-surface)] rounded-2xl overflow-hidden ${i === 0 ? 'col-span-2 aspect-[4/5]' : 'col-span-1 aspect-square'}`}>
                  <Image
                    src={img}
                    alt={`${displayProduct.name} view ${i + 1}`}
                    fill
                    className="object-cover object-center"
                    priority={i === 0}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full lg:w-2/5 flex flex-col">
            <div className="sticky top-24">
              <h2 className="text-sm font-semibold tracking-widest text-[var(--color-foreground-muted)] uppercase mb-2">
                {displayProduct.brand}
              </h2>
              <h1 className="font-editorial text-4xl sm:text-5xl mb-4">{displayProduct.name}</h1>
              
              <div className="flex items-end gap-3 mb-6">
                <span className="text-2xl font-medium">₹{displayProduct.price.toLocaleString()}</span>
                {hasDiscount && (
                  <span className="text-lg text-[var(--color-foreground-muted)] line-through mb-0.5">
                    ₹{displayProduct.original_price.toLocaleString()}
                  </span>
                )}
              </div>

              {/* Form for Add to Cart */}
              <form action={addToCart} className="mt-8">
                <input type="hidden" name="productId" value={displayProduct.id} />
                
                {/* Colors */}
                {displayProduct.colors?.length > 0 && (
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-sm font-medium">Color</h3>
                    </div>
                    <div className="flex gap-3">
                      {displayProduct.colors.map((color: string) => (
                        <label key={color} className="relative cursor-pointer">
                          <input type="radio" name="color" value={color} className="peer sr-only" required defaultChecked={color === displayProduct.colors[0]} />
                          <span className="block px-4 py-2 text-sm border border-[var(--color-border)] rounded-full peer-checked:border-black peer-checked:bg-black peer-checked:text-white transition-colors">
                            {color}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sizes */}
                {displayProduct.sizes?.length > 0 && (
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-sm font-medium">Size</h3>
                      <button type="button" className="text-xs text-[var(--color-foreground-muted)] underline">Size Guide</button>
                    </div>
                    <div className="grid grid-cols-5 gap-3">
                      {displayProduct.sizes.map((size: string) => (
                        <label key={size} className="relative cursor-pointer">
                          <input type="radio" name="size" value={size} className="peer sr-only" required defaultChecked={size === displayProduct.sizes[0]} />
                          <span className="flex items-center justify-center h-12 text-sm border border-[var(--color-border)] rounded-lg peer-checked:border-black peer-checked:bg-black peer-checked:text-white transition-colors">
                            {size}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-4 mb-10">
                  <SubmitButton className="flex-1 py-4 text-base rounded-full" pendingText="Adding...">
                    Add to Bag
                  </SubmitButton>
                  <button 
                    formAction={addToWishlist}
                    className="flex-none flex items-center justify-center w-14 h-14 rounded-full border border-[var(--color-border)] text-black hover:bg-[var(--color-surface)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    <Heart className="h-6 w-6" />
                    <span className="sr-only">Add to wishlist</span>
                  </button>
                </div>
              </form>

              {/* Description */}
              <div className="prose prose-sm text-[var(--color-foreground-muted)] mb-10">
                <p>{displayProduct.description}</p>
              </div>

              {/* Features */}
              <div className="border-t border-[var(--color-border)] py-6 space-y-4">
                <div className="flex items-center text-sm text-[var(--color-foreground-muted)]">
                  <Truck className="h-5 w-5 mr-3 text-black" /> Free shipping on orders over ₹2000
                </div>
                <div className="flex items-center text-sm text-[var(--color-foreground-muted)]">
                  <RotateCcw className="h-5 w-5 mr-3 text-black" /> 14-day hassle-free returns
                </div>
                <div className="flex items-center text-sm text-[var(--color-foreground-muted)]">
                  <ShieldCheck className="h-5 w-5 mr-3 text-black" /> Secure checkout
                </div>
              </div>

              {/* AI Styling Suggestion */}
              <div className="mt-8 rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 p-6 border border-pink-100 dark:from-zinc-900 dark:to-zinc-800 dark:border-zinc-700">
                <div className="flex items-center mb-3">
                  <Sparkles className="h-5 w-5 text-[var(--color-accent)] mr-2" />
                  <h3 className="font-semibold">AI Stylist Says</h3>
                </div>
                <p className="text-sm text-[var(--color-foreground-muted)] leading-relaxed">
                  "Pair this {displayProduct.name.toLowerCase()} with high-waisted wide-leg trousers and minimal silver jewelry for a clean, elevated look. If you're going casual, throw it over a cropped baby tee and vintage wash denim."
                </p>
                <Link href="/ai-stylist" className="inline-block mt-4 text-sm font-medium text-[var(--color-accent)] hover:underline">
                  Ask for more ways to wear this &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <ProductReviews productId={displayProduct.id} reviews={reviews} />
      </main>

      <Footer />
    </>
  )
}
