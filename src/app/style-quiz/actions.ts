'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function submitStyleQuiz(data: any) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  // Check if profile exists
  const { data: profile } = await supabase
    .from('profiles')
    .select('id')
    .eq('id', user.id)
    .single()

  if (!profile) {
    // Attempt to create a profile just in case it wasn't created by auth trigger (we don't have an auth trigger in schema yet, so we must ensure profile exists)
    const { error: profileError } = await supabase.from('profiles').insert({
      id: user.id,
      email: user.email,
      full_name: user.user_metadata?.full_name || '',
    })
    
    if (profileError) {
      return { error: `Failed to create profile: ${profileError.message}` }
    }
  }

  // Upsert style preferences
  const { error } = await supabase
    .from('style_preferences')
    .upsert({
      user_id: user.id,
      preferred_styles: [data.style, data.weekend],
      favorite_colors: [data.colors],
      budget_range: data.budget,
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' })

  if (error) {
    console.error('Error saving style preferences:', error)
    return { error: error.message }
  }

  redirect('/profile')
}
