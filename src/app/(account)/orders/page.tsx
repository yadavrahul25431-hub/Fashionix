import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Package } from 'lucide-react'

export default async function OrdersPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  const { data: orders } = await supabase
    .from('orders')
    .select('id, created_at, total_amount, status')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="w-full">
      <h3 className="font-heading text-4xl font-black uppercase text-black mb-8 pb-4 border-b-8 border-black inline-block">Order History</h3>
      
      {(!orders || orders.length === 0) ? (
        <div className="bg-[var(--color-surface)] border-4 border-black shadow-[12px_12px_0_0_#000] p-12 text-center transform rotate-1 max-w-2xl">
          <Package className="h-16 w-16 text-black mx-auto mb-6" />
          <p className="text-xl font-bold uppercase bg-white text-black inline-block px-4 py-2 border-2 border-black mb-6">
            You haven't placed any orders yet.
          </p>
          <div>
            <Link href="/shop" className="text-lg font-black uppercase text-black border-b-4 border-black pb-1 hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors">
              Start shopping
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] max-w-3xl">
          <ul className="divide-y-4 divide-black">
            {orders.map((order: any) => (
              <li key={order.id} className="p-6 hover:bg-[var(--color-surface)] transition-colors group">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-lg font-black uppercase text-black">Order #{order.id.split('-')[0]}</p>
                    <p className="text-sm font-bold uppercase text-[var(--color-foreground-muted)] mt-2">
                      Placed on {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-xl font-black text-black">₹{order.total_amount.toLocaleString()}</p>
                    <p className="text-sm font-bold uppercase bg-black text-white px-2 py-1 mt-2 inline-block transform sm:rotate-2">
                      {order.status}
                    </p>
                  </div>
                </div>
                <div className="mt-6">
                  <Link href={`/orders/${order.id}`} className="text-sm font-black uppercase text-black border-b-2 border-black pb-0.5 group-hover:text-[var(--color-accent)] group-hover:border-[var(--color-accent)] transition-colors">
                    View details
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
