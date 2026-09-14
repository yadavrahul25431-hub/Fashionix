import Link from 'next/link'
import Image from 'next/image'
import { Heart } from 'lucide-react'

export interface Product {
  id: string
  name: string
  slug: string
  price: number
  original_price: number | null
  brand: string
  images: string[]
  is_new: boolean
}

export function ProductCard({ product }: { product: Product }) {
  const hasDiscount = product.original_price && product.original_price > product.price
  
  return (
    <div className="group relative">
      <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-[var(--color-surface)] relative">
        <Link href={`/product/${product.slug}`}>
          <Image
            src={product.images?.[0] || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600'}
            alt={product.name}
            fill
            className="object-cover object-center transition-opacity duration-300 group-hover:opacity-0"
          />
          {product.images?.[1] && (
            <Image
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              fill
              className="object-cover object-center absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.is_new && (
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black shadow-sm">
              New
            </span>
          )}
          {hasDiscount && (
            <span className="rounded-full bg-[var(--color-accent)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
              Sale
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button className="absolute top-2 right-2 rounded-full bg-white/80 backdrop-blur p-2 text-black transition-colors hover:text-[var(--color-accent)] hover:bg-white z-10">
          <Heart className="h-4 w-4" />
        </button>
        
        {/* Quick Add (Visible on hover) */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hidden md:block">
          <button className="w-full rounded-md bg-white/95 py-3 text-sm font-semibold text-black shadow-sm backdrop-blur transition-colors hover:bg-black hover:text-white">
            Quick Add
          </button>
        </div>
      </div>
      
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm font-medium text-[var(--color-foreground)]">
            <Link href={`/product/${product.slug}`}>
              <span aria-hidden="true" className="absolute inset-0 z-0 hidden md:block" />
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-[var(--color-foreground-muted)]">{product.brand}</p>
        </div>
        <div className="text-sm font-medium text-[var(--color-foreground)] flex flex-col items-end">
          <span>₹{product.price.toLocaleString()}</span>
          {hasDiscount && (
            <span className="text-xs text-[var(--color-foreground-muted)] line-through">
              ₹{product.original_price?.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
