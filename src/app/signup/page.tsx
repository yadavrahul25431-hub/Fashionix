'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Mail, Lock, User } from 'lucide-react'
import { signup } from '@/app/auth/actions'
import { SubmitButton } from '@/components/submit-button'

export default function SignupPage() {
  const [state, formAction] = useActionState(signup, null)

  return (
    <div className="flex min-h-screen bg-[var(--color-background)]">
      <div className="flex flex-1 flex-col justify-center px-6 py-12 lg:flex-none lg:px-20 xl:px-24 w-full lg:w-1/2">
        <div className="mx-auto w-full max-w-sm">
          <div>
            <Link href="/" className="font-heading text-2xl font-bold tracking-tighter">
              FASHIONIX
            </Link>
            <h2 className="mt-8 font-editorial text-4xl leading-tight">
              Join the club.
            </h2>
            <p className="mt-2 text-sm text-[var(--color-foreground-muted)]">
              Already have an account?{' '}
              <Link href="/" className="font-medium text-[var(--color-foreground)] hover:text-[var(--color-accent)] transition-colors">
                Sign in
              </Link>
            </p>
          </div>

          <div className="mt-10">
            <form action={formAction} className="space-y-6">
              <div>
                <label htmlFor="full_name" className="block text-sm font-medium leading-6">
                  Full name
                </label>
                <div className="relative mt-2">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <User className="h-5 w-5 text-gray-400" aria-hidden="true" />
                  </div>
                  <input
                    id="full_name"
                    name="full_name"
                    type="text"
                    required
                    className="block w-full rounded-md border-0 py-3 pl-10 text-gray-900 shadow-sm ring-1 ring-inset ring-[var(--color-border)] placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[var(--color-foreground)] sm:text-sm sm:leading-6 bg-[var(--color-surface)]"
                    placeholder="Jane Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium leading-6">
                  Email address
                </label>
                <div className="relative mt-2">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Mail className="h-5 w-5 text-gray-400" aria-hidden="true" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="block w-full rounded-md border-0 py-3 pl-10 text-gray-900 shadow-sm ring-1 ring-inset ring-[var(--color-border)] placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[var(--color-foreground)] sm:text-sm sm:leading-6 bg-[var(--color-surface)]"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium leading-6">
                  Password
                </label>
                <div className="relative mt-2">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Lock className="h-5 w-5 text-gray-400" aria-hidden="true" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    className="block w-full rounded-md border-0 py-3 pl-10 text-gray-900 shadow-sm ring-1 ring-inset ring-[var(--color-border)] placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[var(--color-foreground)] sm:text-sm sm:leading-6 bg-[var(--color-surface)]"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="confirm_password" className="block text-sm font-medium leading-6">
                  Confirm Password
                </label>
                <div className="relative mt-2">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Lock className="h-5 w-5 text-gray-400" aria-hidden="true" />
                  </div>
                  <input
                    id="confirm_password"
                    name="confirm_password"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    className="block w-full rounded-md border-0 py-3 pl-10 text-gray-900 shadow-sm ring-1 ring-inset ring-[var(--color-border)] placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[var(--color-foreground)] sm:text-sm sm:leading-6 bg-[var(--color-surface)]"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {state?.error && (
                <div className="text-red-500 text-sm">{state.error}</div>
              )}

              <div>
                <SubmitButton pendingText="Creating account...">
                  Create account <ArrowRight className="ml-2 h-4 w-4" />
                </SubmitButton>
              </div>
            </form>
          </div>
        </div>
      </div>
      
      {/* Visual side for large screens */}
      <div className="relative hidden w-0 flex-1 lg:block">
        <Image
          className="absolute inset-0 h-full w-full object-cover"
          src="/images/hero.png"
          alt="Fashion editorial"
          fill
          priority
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-10 left-10 right-10">
          <p className="font-editorial text-4xl text-white">
            "Discover your next era."
          </p>
        </div>
      </div>
    </div>
  )
}
