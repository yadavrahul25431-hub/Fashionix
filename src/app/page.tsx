'use client'

import { useActionState, useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Mail, Lock } from 'lucide-react'
import { login } from '@/app/auth/actions'
import { SubmitButton } from '@/components/submit-button'

function LoginForm() {
  const [state, formAction] = useActionState(login, null)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [phase, setPhase] = useState(0)
  const router = useRouter()
  const searchParams = useSearchParams()
  const urlError = searchParams.get('error')

  useEffect(() => {
    if (state?.success) {
      setIsTransitioning(true)
      
      const p1 = setTimeout(() => setPhase(1), 300)
      const p2 = setTimeout(() => setPhase(2), 900)
      const p3 = setTimeout(() => setPhase(3), 1500)
      
      // Wait for animation to finish before redirecting
      const p4 = setTimeout(() => {
        const redirectPath = searchParams.get('redirect') || '/home'
        router.push(redirectPath)
      }, 2500) 
      
      return () => {
        clearTimeout(p1)
        clearTimeout(p2)
        clearTimeout(p3)
        clearTimeout(p4)
      }
    }
  }, [state, router, searchParams])

  return (
    <>
      {/* Fullscreen Transition Overlay */}
      <div 
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.87,0,0.13,1)] ${
          isTransitioning ? 'translate-y-0' : 'translate-y-full'
        }`}
        style={{ 
          backgroundColor: '#B5E641', // Lime green background
          backgroundImage: 'radial-gradient(rgba(0,0,0,0.2) 2px, transparent 2px)', 
          backgroundSize: '24px 24px',
          borderTop: isTransitioning ? '8px solid black' : 'none' 
        }}
      >
        {phase === 1 && (
          <h1 className="font-heading text-[12rem] md:text-[20rem] font-black uppercase text-black tracking-tighter leading-none transform -rotate-3 scale-110 animate-pulse drop-shadow-[10px_10px_0_rgba(0,0,0,0.3)]">
            NO
          </h1>
        )}
        
        {phase === 2 && (
          <h1 className="font-heading text-[9rem] md:text-[15rem] font-black uppercase text-black tracking-tighter leading-none transform rotate-2 scale-125 animate-pulse drop-shadow-[10px_10px_0_rgba(0,0,0,0.3)]">
            RULES
          </h1>
        )}

        {phase === 3 && (
          <div className="flex flex-col items-center animate-in zoom-in duration-300">
            <div className="relative">
              {/* Pink offset box */}
              <div className="absolute inset-0 bg-[#FF69B4] transform translate-x-4 translate-y-4 border-4 border-black"></div>
              {/* Main text box */}
              <div className="relative bg-white border-4 border-black px-8 py-4 transform -rotate-2">
                <h1 className="font-heading text-6xl md:text-9xl font-black uppercase text-black tracking-tighter leading-none">
                  FASHIONIX
                </h1>
              </div>
            </div>
            <p className="mt-12 text-2xl font-black uppercase bg-black text-[#B5E641] px-6 py-2 transform rotate-1 border-2 border-black">
              100% RAW
            </p>
          </div>
        )}
      </div>

      <div className="min-h-screen bg-[#FDFBF7] flex flex-col overflow-hidden relative">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }} />

        {/* Header */}
        <header className="flex items-center justify-between px-6 py-6 lg:px-12 relative z-10 border-b-4 border-black bg-white/50 backdrop-blur-sm">
          <Link href="/" className="font-heading text-2xl font-black tracking-tighter text-black uppercase">
            Fashionix
          </Link>
          <nav className="hidden md:flex items-center gap-8 font-bold uppercase text-sm">
            <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">Home</Link>
            <Link href="/shop" className="hover:text-[var(--color-accent)] transition-colors">New Arrival</Link>
            <Link href="/shop" className="hover:text-[var(--color-accent)] transition-colors">Shop</Link>
            <Link href="/about" className="hover:text-[var(--color-accent)] transition-colors">About Us</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/" className="font-bold uppercase text-sm border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors bg-white shadow-[2px_2px_0_0_#000]">
              Log In
            </Link>
            <Link href="/signup" className="font-bold uppercase text-sm bg-black text-white border-2 border-black px-4 py-2 hover:bg-[var(--color-accent)] hover:text-black transition-colors">
              Sign Up
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center pt-16 px-4 relative z-10">
          
          <div className="text-center mb-12">
            <div className="inline-block bg-[var(--color-surface)] border-4 border-black px-6 py-2 rounded-full mb-6 shadow-[4px_4px_0_0_#000] transform -rotate-2">
              <span className="font-bold uppercase text-black text-sm tracking-wider">Effortless Elegance, Every Day</span>
            </div>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-[5.5rem] font-black uppercase text-black tracking-tighter leading-[1.1] max-w-4xl mx-auto">
              Elevate Your Style With Bold Fashion
            </h1>
            <p className="mt-6 text-lg font-bold max-w-2xl mx-auto text-black/70 border-l-4 border-black pl-4 text-left">
              Fashionix's styles are fresh, bold, and exactly what is needed to upgrade your wardrobe. Join us and discover your true vibe.
            </p>
          </div>

          {/* Cards Section */}
          <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-12 w-full max-w-7xl pb-24">
            
            {/* Card 1: Left Image */}
            <div className="hidden lg:block relative w-[240px] h-[400px] bg-[#3B8F55] border-4 border-black shadow-[8px_8px_0_0_#000] rounded-[2rem] rounded-tr-none overflow-hidden mt-10 transform -rotate-2 hover:-translate-y-2 transition-transform group">
              <Image src="/images/login_streetwear.jpg" alt="Fashion" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>

            {/* Card 2: The Login Form */}
            <div className="relative w-full max-w-md bg-white border-4 border-black shadow-[12px_12px_0_0_#000] rounded-[2rem] p-8 md:p-10 z-20 mx-4">
              <div className="absolute -top-4 -right-4 bg-[var(--color-accent)] border-4 border-black px-4 py-2 font-black uppercase shadow-[4px_4px_0_0_#000] transform rotate-12">
                ACCESS
              </div>
              <h2 className="font-heading text-4xl font-black uppercase mb-2">Welcome Back</h2>
              <p className="font-bold text-sm text-black/60 mb-8">Enter your credentials to continue.</p>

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

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="password" className="block text-sm font-bold uppercase">
                      Password
                    </label>
                    <Link href="/forgot-password" className="text-sm font-bold uppercase hover:text-[var(--color-accent)] transition-colors">
                      Forgot Password?
                    </Link>
                  </div>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <Lock className="h-5 w-5 text-black" aria-hidden="true" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      className="block w-full border-4 border-black py-3 pl-10 text-black font-bold uppercase placeholder:text-black/30 focus:outline-none focus:ring-0 focus:border-[var(--color-accent)] bg-[var(--color-surface)] shadow-[4px_4px_0_0_#000]"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                {(state?.error || urlError) && (
                  <div className="bg-red-500 text-white font-bold uppercase p-3 border-4 border-black transform -rotate-1 shadow-[4px_4px_0_0_#000]">
                    {state?.error || urlError}
                  </div>
                )}

                <div className="pt-2">
                  <SubmitButton pendingText="AUTHENTICATING...">
                    <span className="flex items-center justify-center font-black tracking-widest">
                      ENTER <ArrowRight className="ml-2 h-5 w-5" />
                    </span>
                  </SubmitButton>
                </div>
              </form>
            </div>

            {/* Card 3: Right Image */}
            <div className="hidden lg:block relative w-[240px] h-[400px] bg-[#2E689C] border-4 border-black shadow-[8px_8px_0_0_#000] rounded-[2rem] rounded-tl-none overflow-hidden mt-10 transform rotate-2 hover:-translate-y-2 transition-transform group">
              <Image src="/images/login_minimal.jpg" alt="Fashion" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>

          </div>

          {/* About Section */}
          <div className="w-full max-w-7xl mx-auto border-t-4 border-black pt-16 pb-12 px-6 flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
            <div className="md:w-1/2">
              <h2 className="font-heading text-5xl md:text-7xl font-black uppercase text-black tracking-tighter mb-6 leading-none">
                FASHIONIX IS A <br/> <span className="bg-[var(--color-accent)] px-4 shadow-[4px_4px_0_0_#000] inline-block mt-2 transform -rotate-2">REBELLION</span>
              </h2>
              <p className="font-bold text-xl border-l-4 border-black pl-6 max-w-lg leading-relaxed mt-8">
                Against boring. We curate bold, unapologetic fashion for the fearless. Step in, find your vibe, and wear your mood without rules.
              </p>
            </div>
            
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-sm bg-[var(--color-surface)] border-4 border-black p-8 shadow-[8px_8px_0_0_#000] transform rotate-2 hover:rotate-0 transition-transform">
                <h3 className="font-black uppercase text-2xl mb-6 text-center tracking-widest">WHY JOIN US?</h3>
                <ul className="space-y-6 font-bold uppercase text-sm">
                  <li className="flex items-center gap-4 text-base">
                    <div className="w-6 h-6 flex-shrink-0 bg-[var(--color-accent)] border-2 border-black shadow-[2px_2px_0_0_#000]"></div>
                    Exclusive early drops
                  </li>
                  <li className="flex items-center gap-4 text-base">
                    <div className="w-6 h-6 flex-shrink-0 bg-white border-2 border-black shadow-[2px_2px_0_0_#000]"></div>
                    AI-powered styling
                  </li>
                  <li className="flex items-center gap-4 text-base">
                    <div className="w-6 h-6 flex-shrink-0 bg-[#D4A5FF] border-2 border-black shadow-[2px_2px_0_0_#000]"></div>
                    Personalized vibe matching
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginForm />
    </Suspense>
  )
}

