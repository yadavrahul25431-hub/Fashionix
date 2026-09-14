import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import CartClient from './cart-client'
import { redirect } from 'next/navigation'

export default async function CartPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/?next=/cart')
  }

  const { data: cartItems } = await supabase
    .from('cart')
    .select(`
      id,
      quantity,
      size,
      color,
      products (
        id,
        name,
        slug,
        price,
        images,
        brand
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-editorial text-4xl sm:text-5xl mb-12">Checkout.</h1>
        <CartClient initialItems={cartItems || []} />
      </main>
      <Footer />
    </>
  )
}
