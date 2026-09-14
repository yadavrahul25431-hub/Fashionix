'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { Lock, ArrowRight } from 'lucide-react'
import { updatePassword } from '@/app/auth/actions'
import { SubmitButton } from '@/components/submit-button'

export default function ResetPasswordPage() {
  const [state, formAction] = useActionState(updatePassword, null)

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }} />

      <div className="relative w-full max-w-md bg-white border-4 border-black shadow-[12px_12px_0_0_#000] rounded-[2rem] p-8 md:p-10 z-20 mx-4">
        <Link href="/" className="font-heading text-2xl font-black tracking-tighter text-black uppercase mb-8 block text-center">
          Fashionix
        </Link>

        <h2 className="font-heading text-4xl font-black uppercase mb-2">New Password</h2>
        <p className="font-bold text-sm text-black/60 mb-8">Enter your new password below.</p>

        <form action={formAction} className="space-y-6">
          <div>
            <label htmlFor="password" className="block text-sm font-bold uppercase mb-2">
              New Password
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Lock className="h-5 w-5 text-black" aria-hidden="true" />
              </div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                className="block w-full border-4 border-black py-3 pl-10 text-black font-bold uppercase placeholder:text-black/30 focus:outline-none focus:ring-0 focus:border-[var(--color-accent)] bg-[var(--color-surface)] shadow-[4px_4px_0_0_#000]"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <label htmlFor="confirm_password" className="block text-sm font-bold uppercase mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Lock className="h-5 w-5 text-black" aria-hidden="true" />
              </div>
              <input
                id="confirm_password"
                name="confirm_password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                className="block w-full border-4 border-black py-3 pl-10 text-black font-bold uppercase placeholder:text-black/30 focus:outline-none focus:ring-0 focus:border-[var(--color-accent)] bg-[var(--color-surface)] shadow-[4px_4px_0_0_#000]"
                placeholder="••••••••"
              />
            </div>
          </div>

          {state?.error && (
            <div className="bg-red-500 text-white font-bold uppercase p-3 border-4 border-black transform -rotate-1 shadow-[4px_4px_0_0_#000]">
              {state.error}
            </div>
          )}

          <div className="pt-2">
            <SubmitButton pendingText="UPDATING...">
              <span className="flex items-center justify-center font-black tracking-widest">
                SET PASSWORD <ArrowRight className="ml-2 h-5 w-5" />
              </span>
            </SubmitButton>
          </div>
        </form>
      </div>
    </div>
  )
}
