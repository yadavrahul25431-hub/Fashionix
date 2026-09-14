'use client'

import { useState } from 'react'
import { SubmitButton } from '@/components/submit-button'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ArrowRight } from 'lucide-react'

export default function CheckoutPage() {
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleStripeCheckout = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    
    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData.entries())

    try {
      const response = await fetch('/api/checkout_sessions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ formData: data }),
      })

      const session = await response.json()

      if (response.ok && session.url) {
        window.location.href = session.url
      } else {
        setError(session.error || 'Failed to initialize Stripe checkout')
        setIsLoading(false)
      }
    } catch (err) {
      console.error(err)
      setError('An unexpected error occurred')
      setIsLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <div className="bg-[var(--color-background)] min-h-screen">
        <main className="mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto lg:max-w-none">
            <h1 className="font-heading text-6xl md:text-8xl font-black uppercase text-black mb-12 drop-shadow-[4px_4px_0_var(--color-accent)] border-b-8 border-black pb-4">
              Checkout
            </h1>

            <form onSubmit={handleStripeCheckout} className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
              {/* Contact / Shipping */}
              <div>
                <div>
                  <h2 className="font-heading text-3xl font-black uppercase bg-black text-white inline-block px-4 py-2 transform -rotate-1 shadow-[4px_4px_0_0_var(--color-accent)] mb-8">Contact information</h2>
                  <div className="mt-4">
                    <label htmlFor="email" className="block text-sm font-bold uppercase text-black">Email address</label>
                    <div className="mt-2">
                      <input type="email" id="email" name="email" autoComplete="email" className="block w-full border-4 border-black shadow-[6px_6px_0_0_#000] focus:shadow-none focus:translate-x-1 focus:translate-y-1 transition-all text-lg font-bold p-3 outline-none" required />
                    </div>
                  </div>
                </div>

                <div className="mt-16 border-t-8 border-black pt-12">
                  <h2 className="font-heading text-3xl font-black uppercase bg-[var(--color-accent)] text-black inline-block px-4 py-2 transform rotate-1 shadow-[4px_4px_0_0_#000] mb-8">Shipping information</h2>
                  <div className="mt-4 grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-6">
                    <div>
                      <label htmlFor="first-name" className="block text-sm font-bold uppercase text-black">First name</label>
                      <div className="mt-2">
                        <input type="text" id="first-name" name="firstName" autoComplete="given-name" className="block w-full border-4 border-black shadow-[6px_6px_0_0_#000] focus:shadow-none focus:translate-x-1 focus:translate-y-1 transition-all text-lg font-bold p-3 outline-none" required />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="last-name" className="block text-sm font-bold uppercase text-black">Last name</label>
                      <div className="mt-2">
                        <input type="text" id="last-name" name="lastName" autoComplete="family-name" className="block w-full border-4 border-black shadow-[6px_6px_0_0_#000] focus:shadow-none focus:translate-x-1 focus:translate-y-1 transition-all text-lg font-bold p-3 outline-none" required />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="address" className="block text-sm font-bold uppercase text-black">Address</label>
                      <div className="mt-2">
                        <input type="text" name="address" id="address" autoComplete="street-address" className="block w-full border-4 border-black shadow-[6px_6px_0_0_#000] focus:shadow-none focus:translate-x-1 focus:translate-y-1 transition-all text-lg font-bold p-3 outline-none" required />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="city" className="block text-sm font-bold uppercase text-black">City</label>
                      <div className="mt-2">
                        <input type="text" name="city" id="city" autoComplete="address-level2" className="block w-full border-4 border-black shadow-[6px_6px_0_0_#000] focus:shadow-none focus:translate-x-1 focus:translate-y-1 transition-all text-lg font-bold p-3 outline-none" required />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="postal-code" className="block text-sm font-bold uppercase text-black">Postal code</label>
                      <div className="mt-2">
                        <input type="text" name="postalCode" id="postal-code" autoComplete="postal-code" className="block w-full border-4 border-black shadow-[6px_6px_0_0_#000] focus:shadow-none focus:translate-x-1 focus:translate-y-1 transition-all text-lg font-bold p-3 outline-none" required />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="phone" className="block text-sm font-bold uppercase text-black">Phone</label>
                      <div className="mt-2">
                        <input type="text" name="phone" id="phone" autoComplete="tel" className="block w-full border-4 border-black shadow-[6px_6px_0_0_#000] focus:shadow-none focus:translate-x-1 focus:translate-y-1 transition-all text-lg font-bold p-3 outline-none" required />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-16 border-t-8 border-black pt-12">
                  <h2 className="font-heading text-3xl font-black uppercase bg-[var(--color-surface)] text-black inline-block px-4 py-2 transform -rotate-1 shadow-[4px_4px_0_0_#000] mb-4">Payment</h2>
                  <p className="mt-4 text-base font-bold uppercase text-black border-l-4 border-[var(--color-accent)] pl-4">
                    You will be securely redirected to Stripe to complete your payment.
                  </p>
                  
                  {error && (
                    <div className="mt-6 text-white font-bold uppercase p-4 bg-red-500 border-4 border-black transform -rotate-1 shadow-[4px_4px_0_0_#000]">
                      {error}
                    </div>
                  )}
                </div>
              </div>

              {/* Order Summary & Submit */}
              <div className="mt-16 lg:mt-0">
                <h2 className="font-heading text-4xl font-black uppercase text-black mb-8 border-b-8 border-black inline-block pb-2">Review & Order</h2>
                <div className="bg-[var(--color-surface)] border-4 border-black shadow-[12px_12px_0_0_#000] p-8 transform rotate-1 sticky top-32">
                  <p className="text-base font-bold uppercase text-black mb-8 bg-white border-4 border-black px-4 py-4">
                    Your cart items will be securely sent to Stripe for payment processing.
                  </p>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center bg-black border-4 border-black px-8 py-4 text-xl font-black text-white shadow-[8px_8px_0_0_var(--color-accent)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase disabled:opacity-75 disabled:cursor-not-allowed group"
                  >
                    {isLoading ? 'LOADING...' : 'PAY SECURELY'} <ArrowRight className="ml-4 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </main>
      </div>
      <Footer />
    </>
  )
}
