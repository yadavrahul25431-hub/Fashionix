'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

// Helper to handle generic auth errors
function getAuthErrorMsg(error: any) {
  if (error?.message?.includes('Invalid login credentials')) {
    return 'Email or password is incorrect.'
  }
  if (error?.message?.includes('Email not confirmed')) {
    return 'Please verify your email before signing in.'
  }
  if (error?.status === 429) {
    return 'Too many attempts. Please wait a moment and try again.'
  }
  if (error?.message) {
    return error.message
  }
  return 'Something went wrong. Please try again.'
}

export async function login(prevState: any, formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: (formData.get('email') as string).trim(),
    password: formData.get('password') as string,
  }

  const { error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    return { error: getAuthErrorMsg(error) }
  }

  revalidatePath('/', 'layout')
  return { success: true }
}

export async function signup(prevState: any, formData: FormData) {
  const supabase = await createClient()

  const email = (formData.get('email') as string).trim()
  const password = formData.get('password') as string
  const confirmPassword = formData.get('confirm_password') as string
  const fullName = formData.get('full_name') as string

  if (password.length < 8) {
    return { error: 'Password must be at least 8 characters.' }
  }

  if (password !== confirmPassword) {
    return { error: 'Passwords do not match.' }
  }

  // Get the base URL for the callback
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_VERCEL_URL 
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}` 
    : 'http://localhost:3000'

  const data = {
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
      emailRedirectTo: `${siteUrl}/auth/callback?next=/home`,
    }
  }

  const { error, data: authData } = await supabase.auth.signUp(data)

  if (error) {
    return { error: getAuthErrorMsg(error) }
  }

  // Since we have RLS and want a profile immediately (or let a trigger handle it),
  // Note: if Email Confirmations are enabled, the user might not be 'active' yet.
  // But signUp with email confirmations enabled still returns user object (just unverified).
  if (authData?.user) {
    const { error: profileError } = await supabase.from('profiles').insert({
      id: authData.user.id,
      email: authData.user.email,
      full_name: fullName || '',
    }).select().single()
    
    // Ignore profile creation errors if it already exists due to a DB trigger
  }

  revalidatePath('/', 'layout')
  
  // We direct them to the verify email page instead of style-quiz because email confirmation is required
  redirect('/verify-email?email=' + encodeURIComponent(email))
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/')
}

export async function resetPassword(prevState: any, formData: FormData) {
  const supabase = await createClient()
  const email = (formData.get('email') as string).trim()

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_VERCEL_URL 
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}` 
    : 'http://localhost:3000'

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/reset-password`,
  })

  // We return success even if error (unless rate limit) to prevent email enumeration
  if (error && error.status === 429) {
    return { error: 'Too many requests. Please wait a moment.' }
  }

  return { success: true }
}

export async function updatePassword(prevState: any, formData: FormData) {
  const supabase = await createClient()
  const password = formData.get('password') as string
  const confirmPassword = formData.get('confirm_password') as string

  if (password.length < 8) {
    return { error: 'Password must be at least 8 characters.' }
  }

  if (password !== confirmPassword) {
    return { error: 'Passwords do not match.' }
  }

  const { error } = await supabase.auth.updateUser({
    password: password
  })

  if (error) {
    return { error: getAuthErrorMsg(error) }
  }

  redirect('/home')
}

export async function resendVerification(email: string) {
  const supabase = await createClient()
  
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_VERCEL_URL 
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}` 
    : 'http://localhost:3000'

  const { error } = await supabase.auth.resend({
    type: 'signup',
    email,
    options: {
      emailRedirectTo: `${siteUrl}/auth/callback?next=/home`,
    }
  })

  if (error) {
    return { error: getAuthErrorMsg(error) }
  }
  
  return { success: true }
}
