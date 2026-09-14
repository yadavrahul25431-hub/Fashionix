import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ArrowRight, Sparkles, Zap, Star } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main className="flex min-h-screen flex-col bg-white overflow-hidden">
        {/* SECTION 2: HERO (BRUTALIST) */}
        <section className="relative flex min-h-[90vh] flex-col-reverse md:flex-row bg-[var(--color-surface)] border-b-4 border-black">
          {/* Chaotic Background Elements */}
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }} />
          
          <div className="flex w-full flex-col justify-center px-4 sm:px-6 md:w-1/2 lg:px-16 py-12 md:py-0 relative z-10">
            <div className="max-w-lg relative mt-12 sm:mt-16 md:mt-0">
              {/* Sticker */}
              <div className="absolute -top-2 -left-2 sm:-top-4 sm:-left-8 bg-[var(--color-accent)] border-4 border-black text-black font-black text-2xl sm:text-3xl px-6 py-3 transform -rotate-12 shadow-[6px_6px_0_0_#000] z-20">
                100% RAW
              </div>
              
              <h1 className="font-heading text-6xl leading-[1.05] sm:text-7xl lg:text-[7rem] font-black tracking-tighter text-black uppercase drop-shadow-[4px_4px_0_rgba(255,0,255,1)]">
                WEAR <br />
                <span className="text-white drop-shadow-[4px_4px_0_#000] relative inline-block my-2">
                  YOUR
                  <div className="absolute inset-x-0 bottom-1 sm:bottom-2 h-3 sm:h-4 bg-[var(--color-accent-secondary)] -z-10 transform -rotate-2"></div>
                </span> <br />
                MOOD.
              </h1>
              
              <p className="mt-8 text-xl text-black font-bold max-w-md border-l-4 border-black pl-4 uppercase">
                Discover pieces that match your style, your vibe, and your moment. No rules.
              </p>
              
              <div className="mt-10 flex flex-col sm:flex-row gap-6">
                <Link
                  href="/shop"
                  className="flex items-center justify-center bg-[var(--color-accent)] border-4 border-black px-8 py-4 text-lg font-black tracking-widest text-black shadow-[8px_8px_0_0_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-[0px_0px_0_0_#000] transition-all uppercase"
                >
                  EXPLORE <ArrowRight className="ml-2 h-6 w-6" />
                </Link>
                <Link
                  href="/ai-stylist"
                  className="flex items-center justify-center bg-white border-4 border-black px-8 py-4 text-lg font-black tracking-widest text-black shadow-[8px_8px_0_0_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-[0px_0px_0_0_#000] hover:bg-[var(--color-foreground-muted)] hover:text-white transition-all uppercase"
                >
                  ASK AI STYLIST <Zap className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
          
          <div className="relative w-full h-[60vh] md:h-auto md:w-1/2 flex items-center justify-center p-8 bg-[var(--color-accent)] border-l-4 border-black">
            <div className="relative w-full max-w-md aspect-[4/5] bg-white border-4 border-black shadow-[16px_16px_0_0_#000] transform rotate-2 hover:rotate-0 transition-transform duration-300">
              <Image
                src="/images/hero.png"
                alt="Fashion editorial"
                fill
                className="object-cover p-2"
                priority
              />
              {/* Overlapping Badges */}
              <div className="absolute -top-6 -right-6 bg-[var(--color-surface)] border-4 border-black rounded-full px-4 py-4 text-sm font-black text-black shadow-[4px_4px_0_0_#000] tracking-widest uppercase transform rotate-12 flex items-center justify-center w-24 h-24 text-center leading-none">
                TRENDING NOW
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[var(--color-accent-secondary)] border-4 border-black px-6 py-2 text-sm font-black text-white shadow-[4px_4px_0_0_#000] flex items-center tracking-widest uppercase transform -rotate-6">
                <Star className="h-5 w-5 mr-2 fill-white" /> AI SELECTED
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: SHOP BY VIBE */}
        <section className="py-32 lg:py-40 px-4 sm:px-6 lg:px-8 bg-white border-b-4 border-black relative overflow-hidden">
          <div className="mx-auto max-w-7xl relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b-8 border-black pb-12">
              <div>
                <h2 className="font-heading text-6xl md:text-8xl font-black uppercase text-black drop-shadow-[4px_4px_0_var(--color-accent)]">Shop <br/>by vibe.</h2>
                <p className="mt-4 text-xl font-bold text-black max-w-md bg-[var(--color-surface)] inline-block p-2 border-2 border-black">
                  Curated collections built around exactly how you want to feel.
                </p>
              </div>
              <Link href="/shop" className="mt-6 md:mt-0 flex items-center text-xl font-black hover:text-[var(--color-accent)] transition-colors uppercase border-4 border-black px-6 py-3 shadow-[6px_6px_0_0_#000] hover:translate-y-1 hover:shadow-none bg-white">
                View all <ArrowRight className="ml-2 h-6 w-6" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-20">
              {/* Vibe 1 */}
              <Link href="/shop?vibe=streetwear" className="group relative block aspect-[4/5] bg-[var(--color-accent)] border-4 border-black shadow-[12px_12px_0_0_#000] transform -rotate-2 hover:rotate-2 hover:-translate-y-4 transition-all">
                <Image
                  src="/images/vibe_streetwear.png"
                  alt="Streetwear"
                  fill
                  className="object-cover border-b-4 border-black filter grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="font-heading text-4xl font-black text-white tracking-widest uppercase">STREET</h3>
                  <p className="mt-2 text-md font-bold text-[var(--color-surface)] uppercase">Baggy fits & bold prints</p>
                </div>
              </Link>

              {/* Vibe 2 */}
              <Link href="/shop?vibe=minimal" className="group relative block aspect-[4/5] bg-white border-4 border-black shadow-[12px_12px_0_0_#000] transform rotate-3 hover:-rotate-1 hover:-translate-y-4 transition-all">
                <Image
                  src="/images/vibe_minimal.png"
                  alt="Minimal"
                  fill
                  className="object-cover border-b-4 border-black"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-white border-t-4 border-black p-6">
                  <h3 className="font-heading text-4xl font-black text-black tracking-widest uppercase text-center">CLEAN</h3>
                </div>
              </Link>

              {/* Vibe 3 */}
              <Link href="/shop?vibe=y2k" className="group relative block aspect-[4/5] bg-[var(--color-foreground-muted)] border-4 border-black shadow-[12px_12px_0_0_#000] transform -rotate-1 hover:rotate-3 hover:-translate-y-4 transition-all">
                <Image
                  src="/images/vibe_y2k.png"
                  alt="Y2K"
                  fill
                  className="object-cover border-b-4 border-black mix-blend-hard-light group-hover:mix-blend-normal"
                />
                <div className="absolute top-4 right-4 bg-[var(--color-accent)] border-4 border-black px-3 py-1 font-black text-xl shadow-[4px_4px_0_0_#000] transform rotate-12">
                  Y2K
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 5: AI FASHION MOMENT (TERMINAL STYLE) */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black relative">
          <div className="mx-auto max-w-5xl">
            {/* Retro OS Window */}
            <div className="border-4 border-white bg-black shadow-[12px_12px_0_0_var(--color-surface)]">
              {/* Window Header */}
              <div className="border-b-4 border-white bg-[var(--color-surface)] p-2 flex justify-between items-center">
                <span className="font-bold uppercase tracking-widest px-2 text-black">AISTYLIST.EXE</span>
                <div className="flex gap-2 pr-2">
                  <div className="w-4 h-4 border-2 border-black bg-white"></div>
                  <div className="w-4 h-4 border-2 border-black bg-white"></div>
                  <div className="w-4 h-4 border-2 border-black bg-[var(--color-accent)]"></div>
                </div>
              </div>
              
              <div className="p-8 md:p-16 text-left relative overflow-hidden">
                <h2 className="font-heading text-5xl sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tighter mb-8">
                  NO IDEA WHAT TO WEAR? <br/>
                  <span className="text-[var(--color-accent)]">WE GOT YOU.</span>
                </h2>
                
                <div className="font-mono text-xl text-[var(--color-surface)] mb-12 space-y-4">
                  <p className="flex items-center"><span className="text-white mr-4">&gt;</span> C:\USER\VIBE: "Build me a casual college outfit."</p>
                  <p className="flex items-center"><span className="text-white mr-4">&gt;</span> C:\USER\VIBE: "Give me a streetwear look under ₹3000."</p>
                  <p className="flex items-center animate-pulse"><span className="text-white mr-4">&gt;</span> _</p>
                </div>

                <Link
                  href="/ai-stylist"
                  className="inline-flex items-center justify-center bg-[var(--color-surface)] border-4 border-white px-8 py-4 text-2xl font-black text-black hover:bg-white hover:text-black transition-colors uppercase shadow-[8px_8px_0_0_#fff] hover:translate-y-1 hover:translate-x-1 hover:shadow-none"
                >
                  INITIALIZE AI <Zap className="ml-4 h-8 w-8" />
                </Link>
              </div>
            </div>
          </div>
        </section>
        
        {/* SECTION 9: NEWSLETTER */}
        <section className="py-24 border-y-4 border-black bg-[var(--color-accent)] relative overflow-hidden">
          {/* Repeating background text */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10 font-heading text-[15rem] font-black tracking-tighter whitespace-nowrap overflow-hidden pointer-events-none text-black">
            STAY IN LOOP STAY IN LOOP
          </div>
          
          <div className="mx-auto max-w-3xl text-center px-4 sm:px-6 lg:px-8 relative z-10 bg-white border-4 border-black p-12 shadow-[16px_16px_0_0_#000]">
            <h2 className="font-heading text-5xl font-black uppercase tracking-tighter">Stay in the loop.</h2>
            <p className="mt-4 text-xl font-bold uppercase bg-black text-white inline-block px-4 py-1 transform -rotate-1">
              Sign up for exclusive drops.
            </p>
            <form className="mt-12 flex flex-col sm:flex-row max-w-lg mx-auto gap-0 border-4 border-black">
              <input
                type="email"
                placeholder="ENTER EMAIL"
                className="w-full min-w-0 flex-auto bg-white px-6 py-4 text-black font-bold uppercase placeholder-black/50 focus:outline-none sm:text-lg"
                required
              />
              <button
                type="submit"
                className="flex-none bg-black px-8 py-4 text-lg font-black text-white hover:bg-[var(--color-accent)] hover:text-black transition-colors uppercase border-l-4 border-black"
              >
                JOIN
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
