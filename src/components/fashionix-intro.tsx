'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function FashionixIntro() {
  const [isVisible, setIsVisible] = useState(false)
  const [isRendered, setIsRendered] = useState(false)
  
  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem('fashionix_intro_seen')
    if (!hasSeenIntro) {
      setIsVisible(true)
      setIsRendered(true)
    }
  }, [])

  const handleComplete = () => {
    sessionStorage.setItem('fashionix_intro_seen', 'true')
    setIsVisible(false)
    setTimeout(() => setIsRendered(false), 1000)
  }

  if (!isRendered) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#CCFF00] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={(def) => {
            if (def && (def as any).opacity === 0) {
              setIsRendered(false)
            }
          }}
        >
          {/* Chaotic Background Pattern */}
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }} />

          {/* Flash 1 */}
          <motion.div
            className="absolute z-10 font-heading text-8xl md:text-[12rem] font-black uppercase text-black"
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.2, 1, 1.5], rotate: [-10, 5, 5, 20] }}
            transition={{ duration: 0.8, times: [0, 0.2, 0.8, 1], ease: "anticipate" }}
          >
            NO
          </motion.div>

          {/* Flash 2 */}
          <motion.div
            className="absolute z-20 font-heading text-8xl md:text-[12rem] font-black uppercase text-[#FF00FF] drop-shadow-[8px_8px_0_#000]"
            initial={{ opacity: 0, scale: 2, rotate: 20 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [2, 1, 1, 0.5], rotate: [20, -5, -5, -20] }}
            transition={{ duration: 0.8, times: [0, 0.2, 0.8, 1], delay: 0.7, ease: "anticipate" }}
          >
            RULES.
          </motion.div>

          {/* Main Logo Slam */}
          <motion.div
            className="absolute z-30 flex flex-col items-center"
            initial={{ opacity: 0, scale: 4, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, type: "spring", damping: 12, stiffness: 100, delay: 1.5 }}
          >
            <h1 className="font-heading text-6xl md:text-9xl font-black tracking-tighter text-black bg-white px-8 py-2 border-8 border-black shadow-[16px_16px_0_0_#FF00FF] transform -rotate-3">
              FASHIONIX
            </h1>
            <motion.div 
              className="mt-8 bg-black text-white font-bold tracking-widest px-6 py-2 border-4 border-black text-xl md:text-2xl"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.8, type: "spring" }}
            >
              100% RAW
            </motion.div>
          </motion.div>

          {/* Invisible timer to trigger the end */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.1, delay: 3.2 }}
            onAnimationComplete={handleComplete}
          />
          
          <button 
            onClick={handleComplete}
            className="absolute bottom-8 right-8 text-black/50 hover:text-black font-mono text-sm tracking-widest z-50 font-bold bg-white px-4 py-2 border-2 border-black"
          >
            [ SKIP ]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
