'use client'

import { useActionState } from 'react'
import { updateProfile } from './actions'
import { SubmitButton } from '@/components/submit-button'

export function ProfileForm({ 
  initialName, 
  email 
}: { 
  initialName: string, 
  email: string 
}) {
  const [state, formAction] = useActionState(updateProfile, null as any)

  return (
    <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-8 max-w-2xl">
      <h3 className="font-heading text-4xl font-black uppercase text-black mb-8 pb-4 border-b-8 border-black inline-block">Profile Settings</h3>
      
      {state?.error && (
        <div className="bg-red-500 text-white font-bold p-4 border-4 border-black mb-6 transform -rotate-1 shadow-[4px_4px_0_0_#000]">
          {state.error}
        </div>
      )}
      
      {state?.success && (
        <div className="bg-green-500 text-black font-bold p-4 border-4 border-black mb-6 transform 1 rotate-1 shadow-[4px_4px_0_0_#000]">
          {state.message}
        </div>
      )}

      <form action={formAction} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-xl font-bold uppercase text-black mb-2">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            disabled
            className="w-full bg-gray-100 border-4 border-black px-4 py-3 font-bold text-gray-500 cursor-not-allowed"
          />
          <p className="mt-2 text-sm font-bold uppercase text-[var(--color-foreground-muted)]">
            Email cannot be changed at this time.
          </p>
        </div>

        <div>
          <label htmlFor="full_name" className="block text-xl font-bold uppercase text-black mb-2">
            Full Name
          </label>
          <input
            id="full_name"
            name="full_name"
            type="text"
            defaultValue={initialName}
            required
            className="w-full bg-white border-4 border-black px-4 py-3 font-bold focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)] focus:border-black transition-shadow"
          />
        </div>

        <div className="pt-4">
          <SubmitButton 
            pendingText="Saving..." 
            className="w-full md:w-auto px-8 py-4 bg-[var(--color-accent)] text-black border-4 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[6px_6px_0_0_#000] hover:-translate-y-1 transition-all"
          >
            SAVE CHANGES
          </SubmitButton>
        </div>
      </form>
    </div>
  )
}
