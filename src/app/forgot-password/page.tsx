'use client'

import { useActionState, useState } from 'react'
import Link from 'next/link'
import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react'
import { resetPassword } from '@/app/auth/actions'
import { SubmitButton } from '@/components/submit-button'

export default function ForgotPasswordPage() {
  const [state, formAction] = useActionState(resetPassword, null)

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }} />

      <div className="relative w-full max-w-md bg-white border-4 border-black shadow-[12px_12px_0_0_#000] rounded-[2rem] p-8 md:p-10 z-20 mx-4">
        <Link href="/" className="font-heading text-2xl font-black tracking-tighter text-black uppercase mb-8 block text-center">
          Fashionix
        </Link>

        <h2 className="font-heading text-4xl font-black uppercase mb-2">Reset Password</h2>
        <p className="font-bold text-sm text-black/60 mb-8">Enter your email and we'll send you a link to reset your password.</p>

        {state?.success ? (
          <div className="text-center">
             <div className="mb-6 bg-green-100 text-green-800 font-bold uppercase p-4 border-4 border-black transform rotate-1 shadow-[4px_4px_0_0_#000] flex flex-col items-center justify-center gap-2 text-sm">
              <CheckCircle2 className="h-8 w-8 mb-2" />
              If an account exists for this email, you'll receive password reset instructions.
            </div>
            <Link
              href="/"
              className="inline-block mt-4 font-bold uppercase text-sm border-4 border-black px-6 py-3 hover:bg-[var(--color-accent)] transition-all bg-[var(--color-surface)] shadow-[4px_4px_0_0_#000]"
            >
              Return to Login
            </Link>
          </div>
        ) : (
          <form action={formAction} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-bold uppercase mb-2">
                Email address
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Mail className="h-5 w-5 text-black" aria-hidden="true" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="block w-full border-4 border-black py-3 pl-10 text-black font-bold uppercase placeholder:text-black/30 focus:outline-none focus:ring-0 focus:border-[var(--color-accent)] bg-[var(--color-surface)] shadow-[4px_4px_0_0_#000]"
                  placeholder="YOU@EXAMPLE.COM"
                />
              </div>
            </div>

            {state?.error && (
              <div className="bg-red-500 text-white font-bold uppercase p-3 border-4 border-black transform -rotate-1 shadow-[4px_4px_0_0_#000]">
                {state.error}
              </div>
            )}

            <div className="pt-2 flex flex-col gap-4">
              <SubmitButton pendingText="SENDING...">
                <span className="flex items-center justify-center font-black tracking-widest">
                  SEND LINK <ArrowRight className="ml-2 h-5 w-5" />
                </span>
              </SubmitButton>
              
              <Link
                href="/"
                className="text-center font-bold uppercase text-sm border-4 border-black px-4 py-3 hover:bg-black hover:text-white transition-all shadow-[4px_4px_0_0_#000]"
              >
                Back to Login
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
