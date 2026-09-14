import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { redirect, notFound } from 'next/navigation'
import { CheckCircle2, ChevronLeft } from 'lucide-react'
import Image from 'next/image'

export default async function OrderConfirmationPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  const { data: order } = await supabase
    .from('orders')
    .select(`
      id,
      total_amount,
      status,
      created_at,
      shipping_address,
      order_items (
        id,
        quantity,
        price,
        size,
        color,
        products (
          name,
          images
        )
      )
    `)
    .eq('id', params.id)
    .eq('user_id', user.id)
    .single()

  if (!order) {
    notFound()
  }

  return (
    <div className="w-full">
      <Link href="/orders" className="inline-flex items-center text-sm font-bold uppercase text-black hover:text-[var(--color-accent)] mb-8 border-b-2 border-transparent hover:border-[var(--color-accent)] transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" />
        Back to Orders
      </Link>
      
      <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-6 sm:p-10 max-w-4xl">
        <div className="border-b-4 border-black pb-8 mb-8">
          <h1 className="text-sm font-bold text-[var(--color-accent)] uppercase tracking-wide">Order Details</h1>
          <p className="mt-2 text-3xl sm:text-4xl font-heading font-black uppercase text-black">Order #{order.id.split('-')[0]}</p>
          <p className="mt-2 text-base font-bold text-[var(--color-foreground-muted)] uppercase">
            Placed on {new Date(order.created_at).toLocaleDateString()}
          </p>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="sr-only">Items</h3>
            <div className="divide-y-4 divide-black border-y-4 border-black">
              {order.order_items.map((item: any) => (
                <div key={item.id} className="py-6 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                  <Image
                    src={item.products.images[0] || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400'}
                    alt={item.products.name}
                    width={100}
                    height={100}
                    className="flex-none bg-gray-100 object-cover object-center w-24 h-32 border-4 border-black shadow-[4px_4px_0_0_#000]"
                  />
                  <div className="flex-auto flex flex-col justify-between">
                    <div>
                      <h4 className="font-heading font-black uppercase text-xl text-black">
                        {item.products.name}
                      </h4>
                      <p className="mt-2 text-sm font-bold uppercase text-[var(--color-foreground-muted)]">
                        {item.color} | Size: {item.size}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex space-x-6">
                        <div>
                          <p className="text-xs font-bold uppercase text-[var(--color-foreground-muted)]">Qty</p>
                          <p className="font-black text-black">{item.quantity}</p>
                        </div>
                      </div>
                      <div>
                        <p className="font-black text-xl text-black">₹{item.price.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
            <div className="bg-[var(--color-surface)] border-4 border-black p-6 transform -rotate-1">
              <h4 className="font-heading font-black uppercase text-xl text-black border-b-2 border-black pb-2 mb-4">Shipping Info</h4>
              <address className="not-italic font-bold uppercase text-sm space-y-1">
                <span className="block text-black">{order.shipping_address.firstName} {order.shipping_address.lastName}</span>
                <span className="block text-gray-600">{order.shipping_address.address}</span>
                <span className="block text-gray-600">{order.shipping_address.city}, {order.shipping_address.postalCode}</span>
              </address>
              
              <div className="mt-6">
                <h4 className="font-heading font-black uppercase text-xl text-black border-b-2 border-black pb-2 mb-4">Status</h4>
                <div className="flex items-center font-bold uppercase">
                  <CheckCircle2 className="h-5 w-5 text-green-500 mr-2" />
                  <span className="bg-black text-white px-2 py-1">{order.status}</span>
                </div>
              </div>
            </div>

            <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0_0_#000]">
              <h4 className="font-heading font-black uppercase text-xl text-black border-b-2 border-black pb-2 mb-4">Order Summary</h4>
              <dl className="space-y-4 text-sm font-bold uppercase">
                <div className="flex justify-between">
                  <dt className="text-gray-600">Subtotal</dt>
                  <dd className="text-black">₹{order.total_amount.toLocaleString()}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Shipping</dt>
                  <dd className="text-black">Free</dd>
                </div>
                <div className="flex justify-between pt-4 border-t-4 border-black">
                  <dt className="text-black font-black text-lg">Total</dt>
                  <dd className="text-black font-black text-xl">₹{order.total_amount.toLocaleString()}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
