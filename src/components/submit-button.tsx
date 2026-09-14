'use client'

import { useFormStatus } from 'react-dom'
import { Loader2 } from 'lucide-react'

interface SubmitButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  pendingText?: string
}

export function SubmitButton({ children, pendingText, ...props }: SubmitButtonProps) {
  const { pending } = useFormStatus()

  return (
    <button
      {...props}
      type="submit"
      disabled={pending || props.disabled}
      className={`flex w-full justify-center items-center rounded-md bg-[var(--color-foreground)] px-3 py-3 text-sm font-semibold leading-6 text-[var(--color-background)] shadow-sm hover:bg-[var(--color-foreground-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-foreground)] transition-colors ${
        props.className || ''
      }`}
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {pendingText || 'Submitting...'}
        </>
      ) : (
        children
      )}
    </button>
  )
}
