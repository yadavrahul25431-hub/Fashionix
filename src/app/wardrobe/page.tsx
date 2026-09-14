import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Plus, Sparkles, Filter, MoreHorizontal } from 'lucide-react'
import { OutfitGenerator } from './outfit-generator'
import { DeleteItemButton } from './delete-button'

export default async function WardrobePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  const { data: wardrobeItems } = await supabase
    .from('wardrobe_items')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const items = wardrobeItems || []

  // Insights
  const topCategory = items.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  const mostCommonCategory = Object.keys(topCategory).sort((a, b) => topCategory[b] - topCategory[a])[0] || 'N/A'

  const topColor = items.reduce((acc, curr) => {
    if (curr.color) acc[curr.color] = (acc[curr.color] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  const mostCommonColor = Object.keys(topColor).sort((a, b) => topColor[b] - topColor[a])[0] || 'N/A'

  return (
    <>
      <Navbar />
      <div className="bg-[var(--color-background)] min-h-screen pb-24">
        
        {/* Header */}
        <div className="bg-[var(--color-surface)] border-b-8 border-black relative overflow-hidden">
          {/* Repeating background text */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10 font-heading text-[10rem] font-black tracking-tighter whitespace-nowrap overflow-hidden pointer-events-none text-black">
            YOUR VIBE YOUR VIBE
          </div>
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 relative z-10">
            <div className="md:flex md:items-center md:justify-between">
              <div className="min-w-0 flex-1">
                <h2 className="font-heading text-6xl md:text-8xl font-black uppercase text-black tracking-tighter drop-shadow-[4px_4px_0_#fff]">
                  MY WARDROBE
                </h2>
                <p className="mt-4 text-xl font-bold uppercase bg-black text-white px-4 py-2 inline-block transform -rotate-1 shadow-[4px_4px_0_0_var(--color-accent)]">
                  Everything you own. No rules.
                </p>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row md:ml-4 md:mt-0 gap-4">
                <Link
                  href="/wardrobe/outfits"
                  className="inline-flex items-center justify-center bg-white border-4 border-black px-6 py-3 font-black uppercase shadow-[6px_6px_0_0_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all text-black"
                >
                  Saved Outfits
                </Link>
                <Link
                  href="/wardrobe/upload"
                  className="inline-flex items-center justify-center bg-black border-4 border-black px-6 py-3 font-black uppercase shadow-[6px_6px_0_0_var(--color-accent)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all text-white"
                >
                  <Plus className="-ml-1 mr-2 h-6 w-6" aria-hidden="true" />
                  Add Item
                </Link>
              </div>
            </div>
          </div>
        </div>

        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            
            {/* Sidebar Insights */}
            <div className="lg:col-span-1 space-y-8">
              
              <OutfitGenerator wardrobeItems={items} />

              <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-6 transform rotate-1">
                <h3 className="font-heading text-3xl font-black uppercase mb-4 border-b-4 border-black pb-2 text-black">Insights</h3>
                <dl className="space-y-4 font-bold uppercase">
                  <div className="flex justify-between items-center pb-4 border-b-4 border-black/10">
                    <dt className="text-sm text-[var(--color-foreground-muted)]">Total Items</dt>
                    <dd className="text-xl text-black bg-[var(--color-surface)] px-2 border-2 border-black">{items.length}</dd>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b-4 border-black/10">
                    <dt className="text-sm text-[var(--color-foreground-muted)]">Top Category</dt>
                    <dd className="text-base text-black bg-[#D4A5FF] px-2 border-2 border-black">{mostCommonCategory}</dd>
                  </div>
                  <div className="flex justify-between items-center">
                    <dt className="text-sm text-[var(--color-foreground-muted)]">Top Color</dt>
                    <dd className="text-base text-black bg-[var(--color-accent)] text-white px-2 border-2 border-black">{mostCommonColor}</dd>
                  </div>
                </dl>
              </div>

              {/* Filtering placeholder */}
              <div className="bg-black text-white border-4 border-black shadow-[8px_8px_0_0_var(--color-accent)] p-6 transform -rotate-1 mt-8">
                <div className="flex items-center justify-between mb-4 border-b-4 border-white pb-2">
                  <h3 className="font-heading text-3xl font-black uppercase">Filters</h3>
                  <Filter className="h-6 w-6 text-[var(--color-surface)]" />
                </div>
                <div className="space-y-4 font-bold uppercase mt-6">
                  <label className="flex items-center space-x-4 cursor-pointer group">
                    <div className="w-6 h-6 border-4 border-white group-hover:bg-[var(--color-surface)] transition-colors"></div>
                    <span className="text-lg">T-Shirts</span>
                  </label>
                  <label className="flex items-center space-x-4 cursor-pointer group">
                    <div className="w-6 h-6 border-4 border-white group-hover:bg-[var(--color-surface)] transition-colors"></div>
                    <span className="text-lg">Jackets</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Grid */}
            <div className="lg:col-span-3">
              {items.length === 0 ? (
                <div className="text-center py-24 bg-[var(--color-surface)] border-4 border-black shadow-[12px_12px_0_0_#000] transform -rotate-1">
                  <Sparkles className="mx-auto h-16 w-16 text-black animate-pulse" />
                  <h3 className="mt-6 font-heading text-4xl font-black uppercase text-black">Your digital closet is empty</h3>
                  <p className="mt-4 text-xl font-bold uppercase bg-white text-black inline-block px-4 py-2 border-2 border-black">
                    Start by taking a photo of your favorite piece.
                  </p>
                  <div className="mt-8">
                    <Link
                      href="/wardrobe/upload"
                      className="inline-flex items-center justify-center bg-black border-4 border-black px-8 py-4 font-black uppercase shadow-[6px_6px_0_0_var(--color-accent)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all text-white text-lg"
                    >
                      <Plus className="-ml-1 mr-2 h-6 w-6" aria-hidden="true" />
                      Add Item
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10">
                  {items.map((item) => (
                    <div key={item.id} className="group relative">
                      <div className="aspect-[3/4] w-full overflow-hidden border-4 border-black shadow-[6px_6px_0_0_#000] bg-white group-hover:-translate-y-2 group-hover:shadow-[10px_10px_0_0_var(--color-accent)] transition-all">
                        <Image
                          src={item.image_url}
                          alt={item.name || 'Wardrobe item'}
                          fill
                          className="object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-500"
                        />
                      </div>
                      <div className="mt-6 flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-black uppercase text-black bg-[var(--color-surface)] border-2 border-black inline-block px-2 transform -rotate-2">
                            {item.name || item.category || 'Unnamed Item'}
                          </h3>
                          <p className="mt-3 text-sm font-bold uppercase text-[var(--color-foreground-muted)] border-l-4 border-black pl-2">
                            {item.color} <br/> {item.style}
                          </p>
                        </div>
                        <DeleteItemButton id={item.id} imagePath={item.image_path} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </main>
      </div>
      <Footer />
    </>
  )
}
