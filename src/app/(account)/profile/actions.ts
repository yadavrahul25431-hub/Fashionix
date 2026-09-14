'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateProfile(prevState: any, formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Not authenticated' }
  }

  const fullName = formData.get('full_name') as string

  if (!fullName || fullName.trim().length === 0) {
    return { error: 'Name cannot be empty' }
  }

  const { error } = await supabase
    .from('profiles')
    .update({ full_name: fullName.trim() })
    .eq('id', user.id)

  if (error) {
    return { error: 'Failed to update profile. Please try again.' }
  }

  revalidatePath('/profile', 'layout')
  return { success: true, message: 'Profile updated successfully!' }
}
