import { createClient } from '@/lib/supabase/server'
import { ProductCard } from '@/components/product-card'
import { redirect } from 'next/navigation'

export default async function WishlistPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/?next=/wishlist')
  }

  const { data: wishlistItems } = await supabase
    .from('wishlist')
    .select(`
      id,
      products (
        id,
        name,
        slug,
        price,
        original_price,
        images,
        brand,
        is_new
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="w-full">
      <div className="border-b-8 border-black pb-8 mb-12">
        <h1 className="font-heading text-4xl sm:text-6xl font-black uppercase text-black drop-shadow-[4px_4px_0_var(--color-accent)] mb-4">WISHLIST</h1>
        <p className="text-xl font-bold uppercase bg-black text-white inline-block px-4 py-2 transform rotate-1 border-2 border-black">
          {wishlistItems?.length || 0} ITEMS SAVED
        </p>
      </div>

      {(!wishlistItems || wishlistItems.length === 0) ? (
        <div className="py-24 text-center bg-[var(--color-surface)] border-4 border-black shadow-[12px_12px_0_0_#000] transform -rotate-1 max-w-2xl">
          <h2 className="font-heading text-3xl font-black uppercase text-black mb-4 px-4">Your future favorites live here.</h2>
          <p className="font-bold text-lg uppercase bg-white text-black inline-block px-4 py-2 border-2 border-black">Save items you love to review later.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {wishlistItems.map((item: any) => (
            <div key={item.id} className="relative">
              {/* Normally we'd want a specific WishlistCard to handle removal easily, but we reuse ProductCard for now */}
              <ProductCard product={item.products} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
