'use client'

import { Suspense, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Mail, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react'
import { resendVerification } from '@/app/auth/actions'

function VerifyEmailContent() {
  const searchParams = useSearchParams()
  const email = searchParams.get('email') || 'your email'
  
  const [cooldown, setCooldown] = useState(0)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleResend = async () => {
    if (cooldown > 0) return
    
    setStatus('loading')
    const result = await resendVerification(email)
    
    if (result.error) {
      setStatus('error')
      setErrorMessage(result.error)
    } else {
      setStatus('success')
      setCooldown(60)
      
      const interval = setInterval(() => {
        setCooldown((prev) => {
          if (prev <= 1) {
            clearInterval(interval)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }} />

      <div className="relative w-full max-w-md bg-white border-4 border-black shadow-[12px_12px_0_0_#000] rounded-[2rem] p-8 md:p-10 z-20 mx-4 text-center">
        <div className="mx-auto w-16 h-16 bg-[#B5E641] border-4 border-black rounded-full flex items-center justify-center mb-6 shadow-[4px_4px_0_0_#000] transform -rotate-3">
          <Mail className="h-8 w-8 text-black" />
        </div>
        
        <h2 className="font-heading text-4xl font-black uppercase mb-4 tracking-tighter">Check your inbox</h2>
        
        <p className="font-bold text-sm text-black/70 mb-8 border-l-4 border-black pl-4 text-left">
          We've sent a verification link to <br/>
          <span className="text-black bg-[#B5E641] px-1">{email}</span>
          <br/><br/>
          Verify your email to continue your Fashionix journey.
        </p>

        {status === 'success' && (
          <div className="mb-6 bg-green-100 text-green-800 font-bold uppercase p-3 border-4 border-black transform rotate-1 shadow-[4px_4px_0_0_#000] flex items-center justify-center gap-2 text-sm">
            <CheckCircle2 className="h-4 w-4" />
            Verification email sent.
          </div>
        )}

        {status === 'error' && (
          <div className="mb-6 bg-red-500 text-white font-bold uppercase p-3 border-4 border-black transform -rotate-1 shadow-[4px_4px_0_0_#000] flex items-center justify-center gap-2 text-sm">
            <AlertCircle className="h-4 w-4" />
            {errorMessage}
          </div>
        )}

        <div className="flex flex-col gap-4">
          <button
            onClick={handleResend}
            disabled={cooldown > 0 || status === 'loading'}
            className="w-full font-bold uppercase text-sm border-4 border-black px-4 py-3 hover:bg-[var(--color-accent)] hover:-translate-y-1 transition-all bg-[var(--color-surface)] shadow-[4px_4px_0_0_#000] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            {status === 'loading' 
              ? 'Sending...' 
              : cooldown > 0 
                ? `Resend available in ${cooldown}s` 
                : 'Resend Email'}
          </button>
          
          <Link
            href="/signup"
            className="w-full font-bold uppercase text-sm border-4 border-black px-4 py-3 hover:bg-black hover:text-white transition-all shadow-[4px_4px_0_0_#000]"
          >
            Change Email
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center font-bold">Loading...</div>}>
      <VerifyEmailContent />
    </Suspense>
  )
}
