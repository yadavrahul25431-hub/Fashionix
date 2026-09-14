'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function submitOrder(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  // 1. Get current cart
  const { data: cartItems } = await supabase
    .from('cart')
    .select(`
      id, quantity, size, color, product_id,
      products ( price )
    `)
    .eq('user_id', user.id)

  if (!cartItems || cartItems.length === 0) {
    return { error: 'Your cart is empty' }
  }

  // 2. Calculate total
  const subtotal = cartItems.reduce((acc: number, item: any) => acc + (item.products.price * item.quantity), 0)
  const shipping = subtotal > 2000 ? 0 : 150
  const total = subtotal + shipping

  // 3. Create order
  const address = {
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    address: formData.get('address'),
    city: formData.get('city'),
    postalCode: formData.get('postalCode'),
    phone: formData.get('phone'),
  }

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      user_id: user.id,
      total_amount: total,
      status: 'Confirmed',
      shipping_address: address,
    })
    .select()
    .single()

  if (orderError) {
    return { error: 'Failed to create order. Please try again.' }
  }

  // 4. Create order items
  const orderItemsData = cartItems.map((item: any) => ({
    order_id: order.id,
    product_id: item.product_id,
    quantity: item.quantity,
    price: item.products.price,
    size: item.size,
    color: item.color,
  }))

  await supabase.from('order_items').insert(orderItemsData)

  // 5. Clear cart
  await supabase.from('cart').delete().eq('user_id', user.id)

  redirect(`/orders/${order.id}`)
}
