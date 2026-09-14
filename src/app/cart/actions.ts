'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function removeCartItem(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return

  const cartItemId = formData.get('cartItemId') as string

  await supabase
    .from('cart')
    .delete()
    .eq('id', cartItemId)
    .eq('user_id', user.id)

  revalidatePath('/cart')
}

export async function updateCartItemQuantity(cartItemId: string, newQuantity: number) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return

  if (newQuantity < 1) return

  await supabase
    .from('cart')
    .update({ quantity: newQuantity, updated_at: new Date().toISOString() })
    .eq('id', cartItemId)
    .eq('user_id', user.id)

  revalidatePath('/cart')
}

export async function proceedToCheckout() {
  redirect('/checkout')
}
