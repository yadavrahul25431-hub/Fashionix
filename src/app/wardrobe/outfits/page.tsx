import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ArrowLeft, Trash2, Calendar, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { revalidatePath } from 'next/cache'

async function deleteOutfit(id: string) {
  'use server'
  const supabase = await createClient()
  await supabase.from('saved_outfits').delete().eq('id', id)
  revalidatePath('/wardrobe/outfits')
}

export default async function SavedOutfitsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  // Fetch saved outfits
  const { data: savedOutfits } = await supabase
    .from('saved_outfits')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  // Fetch all wardrobe items to join data (in a real app with many items, 
  // you might do a DB join, but we store an array of IDs in saved_outfits 
  // which makes raw SQL joins tricky without a junction table. We'll fetch all items and map them).
  const { data: wardrobeItems } = await supabase
    .from('wardrobe_items')
    .select('id, name, image_url, category')
    .eq('user_id', user.id)

  const getItemsForOutfit = (itemIds: string[]) => {
    return (itemIds || []).map(id => wardrobeItems?.find(wi => wi.id === id)).filter(Boolean)
  }

  const outfits = savedOutfits || []

  return (
    <>
      <Navbar />
      <div className="bg-[var(--color-background)] min-h-screen pb-24">
        
        <div className="bg-[var(--color-surface)] border-b border-[var(--color-border)]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mb-6">
              <Link href="/wardrobe" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Wardrobe
              </Link>
            </div>
            <div>
              <h1 className="text-4xl font-bold leading-7 text-gray-900 sm:truncate sm:text-5xl sm:tracking-tight font-editorial">
                Saved Outfits
              </h1>
              <p className="mt-2 text-sm text-[var(--color-foreground-muted)]">
                Your personal lookbook. Looks you've built and saved for later.
              </p>
            </div>
          </div>
        </div>

        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
          {outfits.length === 0 ? (
            <div className="text-center py-24 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
              <Sparkles className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-4 text-sm font-semibold text-gray-900">No saved outfits yet</h3>
              <p className="mt-1 text-sm text-gray-500 mb-6">Head back to your wardrobe and use the AI Generator to build your first look.</p>
              <Link href="/wardrobe" className="inline-flex items-center rounded-md bg-black px-4 py-2 font-medium text-white shadow-sm hover:bg-gray-800">
                Go to Wardrobe
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {outfits.map((outfit) => {
                const items = getItemsForOutfit(outfit.item_ids)
                return (
                  <div key={outfit.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm flex flex-col relative group">
                    
                    {/* Delete button (Server action form) */}
                    <form action={async () => {
                      'use server'
                      await deleteOutfit(outfit.id)
                    }} className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="bg-white/90 p-2 rounded-full shadow-sm text-red-500 hover:text-red-700 hover:bg-white transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </form>

                    <div className="p-6 pb-4 flex-1">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-editorial text-2xl font-bold">{outfit.name}</h3>
                          <div className="flex items-center text-xs text-gray-500 mt-1 uppercase tracking-wider font-semibold">
                            <span>{outfit.style}</span>
                            <span className="mx-2">•</span>
                            <span>{outfit.occasion}</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-xl mb-6">
                        <p className="text-sm text-gray-700 italic line-clamp-3">"{outfit.ai_description}"</p>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Items</h4>
                        <div className="flex flex-wrap gap-2">
                          {items.map((item: any) => (
                            <div key={item.id} className="flex items-center bg-white border border-gray-200 rounded-lg p-1.5 shadow-sm pr-3 w-[calc(50%-0.25rem)]">
                              <div className="h-8 w-8 rounded bg-gray-100 overflow-hidden mr-2 shrink-0 relative">
                                <Image src={item.image_url} alt={item.name} fill className="object-cover" />
                              </div>
                              <span className="text-xs font-medium truncate">{item.name || item.category}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 mt-auto flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center">
                        <Calendar className="mr-1.5 h-3 w-3" />
                        Added {new Date(outfit.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </main>
      </div>
      <Footer />
    </>
  )
}
