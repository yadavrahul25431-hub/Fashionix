'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react'
import { removeCartItem, updateCartItemQuantity, proceedToCheckout } from './actions'

// Dummy data fallback
const DUMMY_CART_ITEMS = [
  {
    id: 'cart-1',
    product_id: '1',
    quantity: 1,
    size: 'M',
    color: 'Black',
    products: {
      name: 'Oversized Vintage Blazer',
      slug: 'oversized-vintage-blazer',
      price: 4500,
      images: ['https://images.unsplash.com/photo-1591559304252-7104b2b2b1fa?w=400'],
      brand: 'FASHIONIX ARCHIVE'
    }
  }
]

export default function CartClient({ initialItems }: { initialItems: any[] }) {
  const [items, setItems] = useState(initialItems.length > 0 ? initialItems : DUMMY_CART_ITEMS)
  const [isUpdating, setIsUpdating] = useState(false)

  const handleUpdateQuantity = async (id: string, newQuantity: number) => {
    if (newQuantity < 1) return
    setIsUpdating(true)
    
    // Optimistic update
    setItems(items.map(item => item.id === id ? { ...item, quantity: newQuantity } : item))
    
    // Server update
    await updateCartItemQuantity(id, newQuantity)
    setIsUpdating(false)
  }

  const subtotal = items.reduce((acc, item) => acc + (item.products.price * item.quantity), 0)
  const shipping = subtotal > 2000 ? 0 : 150
  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <div className="py-24 text-center">
        <h2 className="font-editorial text-4xl mb-4">Nothing in your bag yet.</h2>
        <p className="text-[var(--color-foreground-muted)] mb-8">Let's find something you'll love.</p>
        <Link href="/shop" className="inline-block rounded-full bg-black px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-gray-800">
          Start Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col lg:flex-row gap-12">
      <div className="w-full lg:w-2/3">
        <div className="border-b border-[var(--color-border)] pb-4 mb-6">
          <h2 className="text-xl font-medium">Your Bag ({items.length} items)</h2>
        </div>

        <ul className="divide-y divide-[var(--color-border)]">
          {items.map((item) => (
            <li key={item.id} className="py-6 flex flex-col sm:flex-row">
              <div className="relative h-32 w-24 sm:h-40 sm:w-32 flex-shrink-0 overflow-hidden rounded-md border border-[var(--color-border)]">
                <Image
                  src={item.products.images[0]}
                  alt={item.products.name}
                  fill
                  className="object-cover object-center"
                />
              </div>

              <div className="mt-4 sm:mt-0 sm:ml-6 flex flex-1 flex-col">
                <div className="flex justify-between">
                  <div>
                    <h3 className="text-base font-medium text-gray-900">
                      <Link href={`/product/${item.products.slug}`}>{item.products.name}</Link>
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-foreground-muted)]">{item.products.brand}</p>
                    <p className="mt-1 text-sm text-[var(--color-foreground-muted)]">
                      {item.color} | Size: {item.size}
                    </p>
                  </div>
                  <p className="text-base font-medium text-gray-900">₹{(item.products.price * item.quantity).toLocaleString()}</p>
                </div>

                <div className="mt-auto flex flex-1 items-end justify-between text-sm pt-4 sm:pt-0">
                  <div className="flex items-center border border-[var(--color-border)] rounded-full">
                    <button
                      type="button"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                      disabled={isUpdating || item.quantity <= 1}
                      className="p-2 text-gray-600 hover:text-black disabled:opacity-50"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-4 font-medium">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                      disabled={isUpdating}
                      className="p-2 text-gray-600 hover:text-black disabled:opacity-50"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <form action={removeCartItem}>
                    <input type="hidden" name="cartItemId" value={item.id} />
                    <button type="submit" className="font-medium text-[var(--color-foreground-muted)] hover:text-red-500 flex items-center">
                      <Trash2 className="h-4 w-4 mr-1" /> Remove
                    </button>
                  </form>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="w-full lg:w-1/3">
        <div className="bg-[var(--color-surface)] rounded-2xl p-6 sm:p-8 border border-[var(--color-border)] sticky top-24">
          <h2 className="text-lg font-medium text-gray-900 mb-6">Order Summary</h2>
          
          <div className="flow-root">
            <dl className="-my-4 divide-y divide-[var(--color-border)] text-sm">
              <div className="flex items-center justify-between py-4">
                <dt className="text-[var(--color-foreground-muted)]">Subtotal</dt>
                <dd className="font-medium text-gray-900">₹{subtotal.toLocaleString()}</dd>
              </div>
              <div className="flex items-center justify-between py-4">
                <dt className="text-[var(--color-foreground-muted)]">Shipping</dt>
                <dd className="font-medium text-gray-900">{shipping === 0 ? 'Free' : `₹${shipping.toLocaleString()}`}</dd>
              </div>
              <div className="flex items-center justify-between py-4">
                <dt className="text-base font-medium text-gray-900">Order total</dt>
                <dd className="text-base font-medium text-gray-900">₹{total.toLocaleString()}</dd>
              </div>
            </dl>
          </div>

          <form action={proceedToCheckout} className="mt-8">
            <button
              type="submit"
              className="w-full rounded-full border border-transparent bg-[var(--color-foreground)] px-4 py-4 text-base font-medium text-white shadow-sm hover:bg-[var(--color-foreground-muted)] focus:outline-none flex justify-center items-center"
            >
              Checkout <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </form>
          
          <div className="mt-6 flex justify-center text-center text-sm text-[var(--color-foreground-muted)]">
            <p>
              or{' '}
              <Link href="/shop" className="font-medium text-[var(--color-foreground)] hover:text-[var(--color-accent)]">
                Continue Shopping
                <span aria-hidden="true"> &rarr;</span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
