'use client'

import dynamic from 'next/dynamic'

const FashionixIntro3D = dynamic(() => import('./FashionixIntro3D'), {
  ssr: false,
})

export function FashionixIntroWrapper() {
  return <FashionixIntro3D />
}
