'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ArrowLeft, Upload, Loader2, Image as ImageIcon } from 'lucide-react'
import Link from 'next/link'
import { uploadWardrobeItem } from '../actions'

export default function WardrobeUploadPage() {
  const [preview, setPreview] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Image must be less than 5MB')
        setPreview(null)
        return
      }
      setError(null)
      const url = URL.createObjectURL(file)
      setPreview(url)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsUploading(true)
    setError(null)
    
    const formData = new FormData(e.currentTarget)
    
    const result = await uploadWardrobeItem(formData)
    
    // uploadWardrobeItem will redirect on success, so if we get here it's an error
    if (result?.error) {
      setError(result.error)
      setIsUploading(false)
    }
  }

  return (
    <>
      <Navbar />
      <div className="bg-[var(--color-background)] min-h-screen">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
          
          <div className="mb-8">
            <Link href="/wardrobe" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Wardrobe
            </Link>
          </div>

          <div className="bg-white border border-gray-200 rounded-3xl p-8 sm:p-12 shadow-sm">
            <h1 className="text-3xl font-editorial font-bold mb-2">Add to Wardrobe</h1>
            <p className="text-gray-500 mb-10">Upload a photo of your clothing item. Our AI will analyze the color, style, and fit automatically.</p>

            {error && (
              <div className="mb-8 p-4 bg-red-50 text-red-600 rounded-xl text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="flex justify-center w-full">
                <label htmlFor="image" className="relative flex flex-col items-center justify-center w-full h-96 border-2 border-gray-300 border-dashed rounded-2xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors overflow-hidden group">
                  {preview ? (
                    <>
                      <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <p className="text-white font-medium flex items-center"><Upload className="mr-2 h-5 w-5" /> Change Photo</p>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <ImageIcon className="w-10 h-10 mb-3 text-gray-400" />
                      <p className="mb-2 text-sm text-gray-500"><span className="font-semibold text-black">Click to upload</span> or drag and drop</p>
                      <p className="text-xs text-gray-400">JPG, PNG (MAX. 5MB)</p>
                      <p className="mt-4 text-xs font-medium text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full">Pro tip: Lay item flat on a clear background</p>
                    </div>
                  )}
                  <input 
                    id="image" 
                    name="image" 
                    type="file" 
                    accept="image/jpeg, image/png, image/webp" 
                    className="hidden" 
                    onChange={handleFileChange} 
                    required 
                  />
                </label>
              </div>

              <div className="pt-6 border-t border-gray-100 flex justify-end">
                <button
                  type="submit"
                  disabled={!preview || isUploading}
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-black px-8 py-4 text-sm font-medium text-white shadow-sm hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Analyzing with AI...
                    </>
                  ) : (
                    'Add to Closet'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
