'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function addToCart(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  const productId = formData.get('productId') as string
  const size = formData.get('size') as string
  const color = formData.get('color') as string

  // Check if item exists in cart
  const { data: existingCartItem } = await supabase
    .from('cart')
    .select('*')
    .eq('user_id', user.id)
    .eq('product_id', productId)
    .eq('size', size)
    .eq('color', color)
    .single()

  if (existingCartItem) {
    await supabase
      .from('cart')
      .update({ quantity: existingCartItem.quantity + 1, updated_at: new Date().toISOString() })
      .eq('id', existingCartItem.id)
  } else {
    await supabase
      .from('cart')
      .insert({
        user_id: user.id,
        product_id: productId,
        size,
        color,
        quantity: 1,
      })
  }

  revalidatePath('/cart')
  redirect('/cart')
}

export async function addToWishlist(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  const productId = formData.get('productId') as string

  await supabase
    .from('wishlist')
    .insert({
      user_id: user.id,
      product_id: productId,
    })
    // Ignore error if already exists (unique constraint)

  revalidatePath('/wishlist')
  redirect('/wishlist')
}

export async function addReview(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  const productId = formData.get('productId') as string
  const rating = parseInt(formData.get('rating') as string)
  const review = formData.get('review') as string

  await supabase
    .from('reviews')
    .insert({
      user_id: user.id,
      product_id: productId,
      rating,
      review
    })

  // We can't easily access the slug here to revalidate precisely without passing it,
  // but we can revalidate the general paths if needed, or pass slug in formData.
  // We'll rely on the client refreshing or passing it if needed. Let's just do a generic revalidate for now.
  revalidatePath(`/product/[slug]`, 'page')
}

