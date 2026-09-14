import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ArrowRight } from 'lucide-react'

export default function DiscoverPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-white overflow-hidden">
        <section className="relative flex min-h-[70vh] flex-col items-center justify-center p-8 bg-[var(--color-surface)] border-b-4 border-black">
          {/* Chaotic Background Elements */}
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }} />
          
          <div className="relative z-10 text-center max-w-4xl mx-auto mt-16">
            {/* Sticker */}
            <div className="absolute -top-12 -left-8 md:-left-12 bg-[var(--color-accent)] border-4 border-black text-black font-black text-xl px-4 py-2 transform -rotate-6 shadow-[4px_4px_0_0_#000] z-20">
              COMING SOON
            </div>
            
            <h1 className="font-heading text-6xl sm:text-7xl md:text-9xl font-black tracking-tighter text-black uppercase drop-shadow-[4px_4px_0_rgba(255,0,255,1)]">
              DISCOVER <br />
              <span className="text-white drop-shadow-[4px_4px_0_#000] relative inline-block my-2">
                WHAT'S NEXT
                <div className="absolute inset-x-0 bottom-2 h-4 bg-[var(--color-accent-secondary)] -z-10 transform -rotate-1"></div>
              </span>
            </h1>
            
            <p className="mt-12 text-xl text-black font-bold max-w-2xl mx-auto uppercase bg-white border-4 border-black p-4 shadow-[8px_8px_0_0_#000] transform rotate-1">
              Our curated editorial lookbooks are dropping soon. In the meantime, explore the latest pieces in the shop.
            </p>
            
            <div className="mt-12 flex justify-center">
              <Link
                href="/shop"
                className="flex items-center justify-center bg-black border-4 border-black px-12 py-6 text-xl font-black tracking-widest text-white shadow-[8px_8px_0_0_var(--color-accent)] hover:translate-x-1 hover:translate-y-1 hover:shadow-[0px_0px_0_0_var(--color-accent)] transition-all uppercase"
              >
                GO TO SHOP <ArrowRight className="ml-4 h-8 w-8" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
