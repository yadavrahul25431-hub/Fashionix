import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
  apiVersion: '2026-07-29.dahlia' as any,
})

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

// Removed module level supabaseAdmin instantiation
export async function POST(req: Request) {
  if (!webhookSecret || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json({ error: 'Webhook secret or Supabase Service Key not configured' }, { status: 500 })
  }

  // Use service role for webhook to bypass RLS
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.SUPABASE_SERVICE_ROLE_KEY
  )

  const payload = await req.text()
  const sig = req.headers.get('stripe-signature') as string

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(payload, sig, webhookSecret)
  } catch (err: any) {
    console.error(`Webhook Error: ${err.message}`)
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const userId = session.metadata?.userId
    const shippingAddress = session.metadata?.shippingAddress ? JSON.parse(session.metadata.shippingAddress) : {}

    if (userId) {
      // 1. Get cart items for the user
      const { data: cartItems } = await supabaseAdmin
        .from('cart')
        .select('*, products(price)')
        .eq('user_id', userId)

      if (cartItems && cartItems.length > 0) {
        // 2. Create the order
        const totalAmount = session.amount_total ? session.amount_total / 100 : 0
        
        const { data: order, error: orderError } = await supabaseAdmin
          .from('orders')
          .insert({
            user_id: userId,
            total_amount: totalAmount,
            status: 'Paid',
            shipping_address: shippingAddress,
          })
          .select()
          .single()

        if (!orderError && order) {
          // 3. Create order items
          const orderItemsData = cartItems.map((item: any) => ({
            order_id: order.id,
            product_id: item.product_id,
            quantity: item.quantity,
            price: item.products.price,
            size: item.size,
            color: item.color,
          }))

          await supabaseAdmin.from('order_items').insert(orderItemsData)

          // 4. Clear the cart
          await supabaseAdmin.from('cart').delete().eq('user_id', userId)
        } else {
          console.error("Order creation failed during webhook processing:", orderError)
        }
      }
    }
  }

  return NextResponse.json({ received: true })
}
