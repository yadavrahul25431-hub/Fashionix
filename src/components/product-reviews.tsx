'use client'

import { useState } from 'react'
import { Star } from 'lucide-react'
import { addReview } from '@/app/product/[slug]/actions'

export function ProductReviews({ 
  productId, 
  reviews 
}: { 
  productId: string, 
  reviews: any[] 
}) {
  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const formData = new FormData(e.currentTarget)
    formData.append('productId', productId)
    formData.append('rating', rating.toString())
    
    await addReview(formData)
    setIsSubmitting(false)
    // Next.js server action will handle revalidation, so the new review should appear.
    // Reset form
    ;(e.target as HTMLFormElement).reset()
    setRating(5)
  }

  // Calculate average rating
  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : 0

  return (
    <div className="mt-16 border-t border-[var(--color-border)] pt-10">
      <h2 className="font-editorial text-3xl mb-8">Customer Reviews</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Reviews List */}
        <div className="md:col-span-2 space-y-8">
          {reviews.length === 0 ? (
            <p className="text-[var(--color-foreground-muted)]">No reviews yet. Be the first to share your thoughts!</p>
          ) : (
            reviews.map((review: any) => (
              <div key={review.id} className="border-b border-[var(--color-border)] pb-8">
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400 mr-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className={`h-4 w-4 ${star <= review.rating ? 'fill-current' : 'text-gray-300'}`} />
                    ))}
                  </div>
                  <span className="font-medium">{review.profiles?.full_name || 'Anonymous User'}</span>
                  <span className="text-gray-400 mx-2">•</span>
                  <span className="text-sm text-gray-500">{new Date(review.created_at).toLocaleDateString()}</span>
                </div>
                <p className="text-gray-700">{review.review}</p>
              </div>
            ))
          )}
        </div>

        {/* Review Form */}
        <div>
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 sticky top-24">
            <h3 className="font-medium text-lg mb-4">Write a review</h3>
            
            <div className="mb-6">
              <p className="text-4xl font-bold mb-1">{averageRating}</p>
              <div className="flex items-center text-sm text-gray-500">
                <div className="flex text-yellow-400 mr-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`h-4 w-4 ${star <= Math.round(Number(averageRating)) ? 'fill-current' : 'text-gray-300'}`} />
                  ))}
                </div>
                Based on {reviews.length} review{reviews.length !== 1 ? 's' : ''}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Overall rating</label>
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 focus:outline-none"
                    >
                      <Star className={`h-6 w-6 ${star <= (hoverRating || rating) ? 'fill-current text-yellow-400' : 'text-gray-300'}`} />
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label htmlFor="review" className="block text-sm font-medium text-gray-700 mb-1">Your review</label>
                <textarea
                  id="review"
                  name="review"
                  rows={4}
                  required
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-black focus:ring-black sm:text-sm p-3 border resize-none"
                  placeholder="What did you like or dislike?"
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-md bg-black px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-gray-800 disabled:opacity-50 transition-colors"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
