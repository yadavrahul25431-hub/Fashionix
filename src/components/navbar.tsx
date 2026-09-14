import Link from 'next/link'
import { Search, Heart, ShoppingBag, User, Menu } from 'lucide-react'

export function Navbar() {
  return (
    <>
      {/* Marquee Banner */}
      <div className="w-full bg-[var(--color-accent)] border-b-4 border-black overflow-hidden flex items-center h-10 relative z-50">
        <div className="animate-marquee whitespace-nowrap flex shrink-0 items-center font-bold text-black uppercase tracking-widest text-sm">
          <span className="mx-4">/// NEW DROPS LIVE</span>
          <span className="mx-4">/// FREE SHIPPING OVER $100</span>
          <span className="mx-4">/// USE CODE GENZ20</span>
          <span className="mx-4">/// NEW DROPS LIVE</span>
          <span className="mx-4">/// FREE SHIPPING OVER $100</span>
          <span className="mx-4">/// USE CODE GENZ20</span>
          <span className="mx-4">/// NEW DROPS LIVE</span>
          <span className="mx-4">/// FREE SHIPPING OVER $100</span>
          <span className="mx-4">/// USE CODE GENZ20</span>
        </div>
        {/* Duplicate for seamless looping */}
        <div className="animate-marquee whitespace-nowrap flex shrink-0 items-center font-bold text-black uppercase tracking-widest text-sm">
          <span className="mx-4">/// NEW DROPS LIVE</span>
          <span className="mx-4">/// FREE SHIPPING OVER $100</span>
          <span className="mx-4">/// USE CODE GENZ20</span>
          <span className="mx-4">/// NEW DROPS LIVE</span>
          <span className="mx-4">/// FREE SHIPPING OVER $100</span>
          <span className="mx-4">/// USE CODE GENZ20</span>
          <span className="mx-4">/// NEW DROPS LIVE</span>
          <span className="mx-4">/// FREE SHIPPING OVER $100</span>
          <span className="mx-4">/// USE CODE GENZ20</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 w-full border-b-4 border-black bg-[var(--color-surface)]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Mobile Menu & Search */}
          <div className="flex flex-1 items-center md:hidden">
            <button type="button" className="p-2 border-2 border-transparent hover:border-black hover:bg-[var(--color-accent)] transition-all">
              <span className="sr-only">Open menu</span>
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
            <button type="button" className="ml-2 p-2 border-2 border-transparent hover:border-black hover:bg-[var(--color-accent)] transition-all">
              <span className="sr-only">Search</span>
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Desktop Navigation (Left) */}
          <div className="hidden md:flex md:flex-1 md:items-center md:gap-x-8">
            <Link href="/" className="font-heading text-3xl font-black tracking-tighter bg-black text-[var(--color-surface)] px-3 py-1 transform -rotate-2 hover:rotate-0 transition-transform">
              FASHIONIX
            </Link>
          </div>

          {/* Desktop Center Links */}
          <nav className="hidden md:flex md:gap-x-6">
            <Link href="/shop" className="text-sm font-black tracking-widest border-2 border-transparent px-3 py-1 hover:border-black hover:bg-black hover:text-white transition-all uppercase">SHOP</Link>
            <Link href="/discover" className="text-sm font-black tracking-widest border-2 border-transparent px-3 py-1 hover:border-black hover:bg-black hover:text-white transition-all uppercase">DISCOVER</Link>
            <Link href="/ai-stylist" className="text-sm font-black tracking-widest border-2 border-black bg-[var(--color-accent)] px-3 py-1 shadow-[4px_4px_0_0_#000] hover:translate-y-1 hover:shadow-[0_0_0_0_#000] transition-all uppercase text-black">AI STYLIST</Link>
            <Link href="/wardrobe" className="text-sm font-black tracking-widest border-2 border-transparent px-3 py-1 hover:border-black hover:bg-black hover:text-white transition-all uppercase">WARDROBE</Link>
            <Link href="/shop?trending=true" className="text-sm font-black tracking-widest border-2 border-transparent px-3 py-1 hover:border-black hover:bg-black hover:text-white transition-all uppercase">TRENDING</Link>
          </nav>

          {/* Mobile Logo (Center) */}
          <div className="flex md:hidden">
            <Link href="/" className="font-heading text-2xl font-black tracking-tighter bg-black text-[var(--color-surface)] px-2 py-1 transform -rotate-2">
              FASHIONIX
            </Link>
          </div>

          {/* Right Navigation */}
          <div className="flex flex-1 items-center justify-end md:gap-x-2">
            <button type="button" className="hidden p-2 border-2 border-transparent hover:border-black hover:bg-[var(--color-foreground-muted)] hover:text-white transition-all md:block">
              <span className="sr-only">Search</span>
              <Search className="h-6 w-6" aria-hidden="true" />
            </button>
            <Link href="/wishlist" className="hidden p-2 border-2 border-transparent hover:border-black hover:bg-[var(--color-accent)] transition-all md:block">
              <span className="sr-only">Wishlist</span>
              <Heart className="h-6 w-6" aria-hidden="true" />
            </Link>
            <Link href="/cart" className="p-2 border-2 border-transparent hover:border-black hover:bg-white hover:text-black transition-all">
              <span className="sr-only">Cart</span>
              <div className="relative">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
            </Link>
            <Link href="/profile" className="hidden p-2 border-2 border-transparent hover:border-black hover:bg-[var(--color-accent-secondary)] hover:text-white transition-all md:block">
              <span className="sr-only">Profile</span>
              <User className="h-6 w-6" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>
    </>
  )
}

