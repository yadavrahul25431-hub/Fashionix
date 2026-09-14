'use client'

import { useState } from 'react'
import { Sparkles, Loader2 } from 'lucide-react'
import { generateOutfit, saveOutfit } from './actions'

export function OutfitGenerator({ wardrobeItems }: { wardrobeItems: any[] }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [outfit, setOutfit] = useState<any>(null)
  
  const [occasion, setOccasion] = useState('Casual')
  const [vibe, setVibe] = useState('Streetwear')
  const [weather, setWeather] = useState('Sunny')

  const handleGenerate = async () => {
    setIsLoading(true)
    setOutfit(null)
    
    const { data, error } = await generateOutfit(occasion, vibe, weather)
    
    if (data) {
      setOutfit(data)
    } else {
      alert(error || 'Failed to generate outfit.')
    }
    
    setIsLoading(false)
  }

  const handleSave = async () => {
    if (!outfit) return
    
    const formData = new FormData()
    formData.append('name', outfit.outfit_name)
    formData.append('occasion', occasion)
    formData.append('style', vibe)
    formData.append('itemIds', JSON.stringify(outfit.wardrobe_item_ids))
    formData.append('aiDescription', outfit.explanation)

    await saveOutfit(formData)
    alert('Outfit saved!')
    setIsOpen(false)
  }

  // Get matching items
  const matchedItems = outfit ? wardrobeItems.filter(i => outfit.wardrobe_item_ids.includes(i.id.toString())) : []

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100 shadow-sm relative overflow-hidden">
      <div className="absolute -top-10 -right-10 text-purple-200 opacity-50">
        <Sparkles className="h-40 w-40" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center space-x-2 mb-2">
          <Sparkles className="h-5 w-5 text-indigo-600" />
          <h3 className="font-semibold text-lg text-indigo-900">What should I wear?</h3>
        </div>
        <p className="text-sm text-indigo-700/80 mb-6">
          Let AI build an outfit from your closet.
        </p>
        
        <button
          onClick={() => setIsOpen(true)}
          className="w-full rounded-md bg-indigo-600 px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 transition-colors"
        >
          Generate Look
        </button>
      </div>

      {/* Modal / Flow Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col">
            
            <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-editorial font-bold">Outfit Generator</h2>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-black">
                Close
              </button>
            </div>

            <div className="p-6 flex-1">
              {!outfit && !isLoading && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Occasion</label>
                    <select value={occasion} onChange={(e) => setOccasion(e.target.value)} className="w-full rounded-md border-gray-300 p-3 border">
                      <option>Casual</option>
                      <option>College</option>
                      <option>Work</option>
                      <option>Date Night</option>
                      <option>Party</option>
                      <option>Workout</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Vibe</label>
                    <select value={vibe} onChange={(e) => setVibe(e.target.value)} className="w-full rounded-md border-gray-300 p-3 border">
                      <option>Streetwear</option>
                      <option>Minimal</option>
                      <option>Y2K</option>
                      <option>Old Money</option>
                      <option>Sporty</option>
                      <option>Cozy</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Weather</label>
                    <select value={weather} onChange={(e) => setWeather(e.target.value)} className="w-full rounded-md border-gray-300 p-3 border">
                      <option>Sunny / Hot</option>
                      <option>Mild / Breezy</option>
                      <option>Cold / Winter</option>
                      <option>Rainy</option>
                    </select>
                  </div>

                  <button
                    onClick={handleGenerate}
                    className="w-full rounded-md bg-black px-4 py-4 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition-colors mt-8 flex justify-center items-center"
                  >
                    Generate Magic <Sparkles className="ml-2 h-4 w-4" />
                  </button>
                </div>
              )}

              {isLoading && (
                <div className="py-24 flex flex-col items-center justify-center text-center">
                  <Loader2 className="h-12 w-12 text-indigo-600 animate-spin mb-4" />
                  <h3 className="text-xl font-medium">Styling your look...</h3>
                  <p className="text-gray-500 mt-2">Analyzing your wardrobe items and finding the perfect match.</p>
                </div>
              )}

              {outfit && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="text-center">
                    <h2 className="text-3xl font-editorial font-bold mb-2 uppercase tracking-wide">{outfit.outfit_name}</h2>
                    <p className="text-gray-600 text-sm max-w-md mx-auto">{outfit.explanation}</p>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <h3 className="font-semibold text-sm text-gray-900 mb-4 uppercase tracking-wider">From Your Closet</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {matchedItems.map(item => (
                        <div key={item.id} className="group">
                          <div className="aspect-square bg-white rounded-lg border border-gray-200 overflow-hidden relative mb-2">
                            <img src={item.image_url} alt={item.name} className="object-cover w-full h-full" />
                          </div>
                          <p className="text-xs font-medium text-center truncate">{item.name || item.category}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {outfit.missing_gap && (
                    <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-xl text-center">
                      <Sparkles className="h-6 w-6 text-indigo-500 mx-auto mb-3" />
                      <h3 className="font-semibold text-indigo-900 mb-2">Complete The Look</h3>
                      <p className="text-indigo-700 text-sm mb-4">{outfit.missing_gap}</p>
                      {outfit.suggested_store_product_id && (
                        <div className="inline-block px-4 py-2 bg-white text-indigo-600 font-medium text-sm rounded border border-indigo-200 shadow-sm">
                          Suggested Match Found in Store
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex gap-4 pt-4 border-t border-gray-100">
                    <button onClick={handleSave} className="flex-1 bg-black text-white rounded-md py-3 font-medium hover:bg-gray-800">
                      Save Outfit
                    </button>
                    <button onClick={() => setOutfit(null)} className="flex-1 bg-white border border-gray-300 text-gray-700 rounded-md py-3 font-medium hover:bg-gray-50">
                      Try Another
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
