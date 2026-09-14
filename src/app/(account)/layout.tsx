import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { AccountSidebar } from './account-sidebar'
import { createClient } from '@/lib/supabase/server'

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let initials = 'U'
  let fullName = 'Fashionix User'
  
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('full_name')
      .eq('id', user.id)
      .single()
      
    fullName = profile?.full_name || 'Fashionix User'
    initials = profile?.full_name?.charAt(0) || user.email?.charAt(0).toUpperCase() || 'U'
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <AccountSidebar 
              initials={initials}
              fullName={fullName}
              email={user?.email || ''}
            />
          </div>
          
          {/* Main Content Area */}
          <div className="flex-1 space-y-10 min-w-0">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
