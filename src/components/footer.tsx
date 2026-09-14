import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-black border-t-8 border-black pt-16 pb-8 relative overflow-hidden">
      {/* Subtle background glow effect if needed, but solid black is brutalist */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="font-heading text-4xl md:text-5xl font-black tracking-tighter uppercase text-[var(--color-surface)]">
              FASHIONIX
            </Link>
            <p className="mt-6 max-w-sm text-base font-bold uppercase text-white leading-relaxed border-l-4 border-[var(--color-surface)] pl-4">
              The AI-powered fashion discovery platform for the next generation. Wear your mood, find your vibe.
            </p>
            <div className="mt-8 flex space-x-6">
              <a href="#" className="text-[var(--color-surface)] hover:text-[var(--color-accent)] transform hover:scale-110 transition-transform">
                <span className="sr-only">Instagram</span>
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="0" ry="0" className="border-4 border-[var(--color-surface)]"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="text-[var(--color-surface)] hover:text-[var(--color-accent)] transform hover:scale-110 transition-transform">
                <span className="sr-only">Twitter</span>
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-2xl font-black tracking-widest uppercase border-b-4 border-[var(--color-surface)] text-[var(--color-surface)] pb-2 inline-block mb-4">Shop</h3>
            <ul className="space-y-2 font-bold uppercase text-white">
              <li><Link href="/shop?new=true" className="hover:bg-[var(--color-surface)] hover:text-black px-2 py-1 -ml-2 transition-colors inline-block">New Arrivals</Link></li>
              <li><Link href="/shop?trending=true" className="hover:bg-[var(--color-surface)] hover:text-black px-2 py-1 -ml-2 transition-colors inline-block">Trending</Link></li>
              <li><Link href="/shop" className="hover:bg-[var(--color-surface)] hover:text-black px-2 py-1 -ml-2 transition-colors inline-block">All Categories</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-2xl font-black tracking-widest uppercase border-b-4 border-[var(--color-surface)] text-[var(--color-surface)] pb-2 inline-block mb-4">Discover</h3>
            <ul className="space-y-2 font-bold uppercase text-white">
              <li><Link href="/ai-stylist" className="hover:bg-[var(--color-surface)] hover:text-black px-2 py-1 -ml-2 transition-colors inline-block">AI Stylist</Link></li>
              <li><Link href="/style-quiz" className="hover:bg-[var(--color-surface)] hover:text-black px-2 py-1 -ml-2 transition-colors inline-block">Style Quiz</Link></li>
              <li><Link href="/blog" className="hover:bg-[var(--color-surface)] hover:text-black px-2 py-1 -ml-2 transition-colors inline-block">Style Guide</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-2xl font-black tracking-widest uppercase border-b-4 border-[var(--color-surface)] text-[var(--color-surface)] pb-2 inline-block mb-4">Support</h3>
            <ul className="space-y-2 font-bold uppercase text-white">
              <li><Link href="/contact" className="hover:bg-[var(--color-surface)] hover:text-black px-2 py-1 -ml-2 transition-colors inline-block">Contact Us</Link></li>
              <li><Link href="/faq" className="hover:bg-[var(--color-surface)] hover:text-black px-2 py-1 -ml-2 transition-colors inline-block">FAQ</Link></li>
              <li><Link href="/returns" className="hover:bg-[var(--color-surface)] hover:text-black px-2 py-1 -ml-2 transition-colors inline-block">Returns</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-20 border-t-4 border-[var(--color-surface)] pt-8 flex flex-col md:flex-row justify-between items-center text-[var(--color-surface)]">
          <p className="text-sm font-bold uppercase">
            &copy; {new Date().getFullYear()} Fashionix. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 font-bold uppercase text-sm">
            <Link href="/privacy" className="hover:bg-[var(--color-surface)] hover:text-black px-2 py-1 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:bg-[var(--color-surface)] hover:text-black px-2 py-1 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
