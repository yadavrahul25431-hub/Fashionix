'use client'

import { useState } from 'react'
import { MoreHorizontal, Trash2 } from 'lucide-react'
import { deleteWardrobeItem } from './actions'

export function DeleteItemButton({ id, imagePath }: { id: string, imagePath: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    setIsDeleting(true)
    await deleteWardrobeItem(id, imagePath)
    setIsDeleting(false)
    setIsOpen(false)
  }

  return (
    <div className="relative z-20">
      <button 
        onClick={(e) => {
          e.preventDefault()
          setIsOpen(!isOpen)
        }}
        className="text-gray-400 hover:text-gray-900 p-1"
      >
        <span className="sr-only">Options</span>
        <MoreHorizontal className="h-5 w-5" />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={(e) => {
              e.preventDefault()
              setIsOpen(false)
            }} 
          />
          <div className="absolute right-0 mt-2 w-32 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-20">
            <div className="py-1">
              <button
                onClick={(e) => {
                  e.preventDefault()
                  handleDelete()
                }}
                disabled={isDeleting}
                className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
