import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@/lib/supabase/server'

// Initialize Stripe with placeholder check
const stripeKey = process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder'
const stripe = new Stripe(stripeKey, {
  apiVersion: '2026-07-29.dahlia' as any,
})

export async function POST(req: Request) {
  try {
    if (stripeKey === 'sk_test_placeholder') {
      return NextResponse.json(
        { error: 'Stripe is not configured. Please add STRIPE_SECRET_KEY to your .env.local file.' },
        { status: 500 }
      )
    }

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { formData } = await req.json()

    // 1. Get current cart
    const { data: cartItems } = await supabase
      .from('cart')
      .select(`
        id, quantity, size, color, product_id,
        products ( name, price, images )
      `)
      .eq('user_id', user.id)

    if (!cartItems || cartItems.length === 0) {
      return NextResponse.json({ error: 'Your cart is empty' }, { status: 400 })
    }

    // 2. Format Line Items for Stripe
    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = cartItems.map((item: any) => {
      return {
        price_data: {
          currency: 'inr',
          product_data: {
            name: item.products.name,
            images: item.products.images?.length ? [item.products.images[0]] : [],
            metadata: {
              size: item.size,
              color: item.color,
            }
          },
          unit_amount: item.products.price * 100, // Stripe expects amounts in cents/paise
        },
        quantity: item.quantity,
      }
    })

    // 3. Calculate subtotal to add shipping if needed
    const subtotal = cartItems.reduce((acc: number, item: any) => acc + (item.products.price * item.quantity), 0)
    if (subtotal <= 2000) {
      lineItems.push({
        price_data: {
          currency: 'inr',
          product_data: {
            name: 'Standard Shipping',
          },
          unit_amount: 150 * 100,
        },
        quantity: 1,
      })
    }

    // 4. Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/checkout`,
      customer_email: user.email,
      metadata: {
        userId: user.id,
        shippingAddress: JSON.stringify(formData),
      },
    })

    return NextResponse.json({ url: session.url })
  } catch (error: any) {
    console.error('Error creating checkout session:', error)
    return NextResponse.json(
      { error: error.message || 'Internal Server Error' },
      { status: 500 }
    )
  }
}
