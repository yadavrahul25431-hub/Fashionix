'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Package, Heart, LogOut } from 'lucide-react'
import { logout } from '@/app/auth/actions'

function UserIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

interface AccountSidebarProps {
  initials: string
  fullName: string
  email: string
}

export function AccountSidebar({ initials, fullName, email }: AccountSidebarProps) {
  const pathname = usePathname()

  const isActive = (path: string) => {
    // Exact match for /profile, prefix match for /orders, etc.
    if (path === '/profile' && pathname === '/profile') return true
    if (path !== '/profile' && pathname?.startsWith(path)) return true
    return false
  }

  const links = [
    { href: '/profile', label: 'My Profile', icon: UserIcon },
    { href: '/orders', label: 'Orders', icon: Package },
    { href: '/wishlist', label: 'Wishlist', icon: Heart },
  ]

  return (
    <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-6 transform -rotate-1">
      <div className="flex items-center space-x-4 mb-8 pb-6 border-b-4 border-black">
        <div className="h-16 w-16 bg-[var(--color-accent)] border-4 border-black flex items-center justify-center text-black font-black text-3xl shadow-[4px_4px_0_0_#000]">
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-heading text-xl uppercase text-black truncate">{fullName}</h2>
          <p className="text-sm font-bold uppercase text-[var(--color-foreground-muted)] truncate" title={email}>
            {email}
          </p>
        </div>
      </div>
      
      <nav className="space-y-4 font-bold uppercase">
        {links.map((link) => {
          const active = isActive(link.href)
          const Icon = link.icon
          
          return (
            <Link 
              key={link.href}
              href={link.href} 
              className={`flex items-center space-x-3 px-4 py-3 border-4 border-black transition-all ${
                active 
                  ? 'bg-black text-white shadow-[4px_4px_0_0_var(--color-accent)] transform translate-x-1' 
                  : 'bg-white text-black hover:bg-[var(--color-surface)] hover:shadow-[4px_4px_0_0_#000]'
              }`}
            >
              <Icon className="h-6 w-6 flex-shrink-0" />
              <span>{link.label}</span>
            </Link>
          )
        })}
        
        <form action={logout}>
          <button type="submit" className="w-full flex items-center space-x-3 px-4 py-3 bg-white text-black border-4 border-black hover:bg-red-500 hover:text-white hover:shadow-[4px_4px_0_0_#000] transition-all text-left mt-8">
            <LogOut className="h-6 w-6 flex-shrink-0" />
            <span>Log out</span>
          </button>
        </form>
      </nav>
    </div>
  )
}
