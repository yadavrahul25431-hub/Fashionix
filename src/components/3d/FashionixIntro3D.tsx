'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, Environment } from '@react-three/drei'
import * as THREE from 'three'

import { ShoppingBag3D } from './ShoppingBag3D'
import { ClothingItem3D } from './ClothingItem3D'

// Cinematic Timeline States
type AnimationState = 
  | 'INTRO' 
  | 'LOGO_FADE' 
  | 'BAG_OPEN' 
  | 'EMERGE_TSHIRT'
  | 'EMERGE_HOODIE'
  | 'EMERGE_JEANS'
  | 'EMERGE_JACKET'
  | 'EMERGE_SNEAKERS'
  | 'EMERGE_ACCESSORY'
  | 'ORBIT_REVEAL'
  | 'CAMERA_PUSH'
  | 'HOMEPAGE_REVEAL'
  | 'COMPLETE'

// --- SCENE COMPONENT ---
function Scene({ animationState }: { animationState: AnimationState }) {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null)
  
  // Animation Targets
  const bagOpenProgress = useRef(0)
  const orbitAngle = useRef(0)
  
  // Base Hidden Positions (inside bag)
  const hiddenPos = new THREE.Vector3(0, -1, 0)

  // Composition Targets (Depth is important here)
  const targets = {
    tshirt: new THREE.Vector3(-1.0, 0.6, 0.5),
    hoodie: new THREE.Vector3(1.1, 0.3, -0.6), // Behind tshirt
    jeans: new THREE.Vector3(-0.6, -2.0, 1.2), // Below
    jacket: new THREE.Vector3(0, 1.2, -1.8), // Visual centerpiece in background
    sneakers: new THREE.Vector3(1.0, -2.2, 1.5), // Near bottom
    accessory: new THREE.Vector3(1.8, 0.8, 0.8), // Slightly off center, last
  }
  
  // Current Animated Positions
  const tshirtPos = useRef(hiddenPos.clone())
  const hoodiePos = useRef(hiddenPos.clone())
  const jeansPos = useRef(hiddenPos.clone())
  const jacketPos = useRef(hiddenPos.clone())
  const sneakersPos = useRef(hiddenPos.clone())
  const accessoryPos = useRef(hiddenPos.clone())

  // Track if a state has been reached to trigger emergence
  const stateIndex = [
    'INTRO', 'LOGO_FADE', 'BAG_OPEN', 'EMERGE_TSHIRT', 'EMERGE_HOODIE', 
    'EMERGE_JEANS', 'EMERGE_JACKET', 'EMERGE_SNEAKERS', 'EMERGE_ACCESSORY', 
    'ORBIT_REVEAL', 'CAMERA_PUSH', 'HOMEPAGE_REVEAL', 'COMPLETE'
  ].indexOf(animationState)

  useFrame((state, delta) => {
    // 1. Camera Animation
    if (cameraRef.current) {
      if (stateIndex >= 10) { // CAMERA_PUSH and beyond
        // Dolly forward through the center of the clothes
        cameraRef.current.position.z = THREE.MathUtils.lerp(cameraRef.current.position.z, -1, delta * 2)
        cameraRef.current.position.x = THREE.MathUtils.lerp(cameraRef.current.position.x, 0, delta * 2)
        cameraRef.current.lookAt(0, 0, -2) // Look at jacket in background
      } else if (stateIndex >= 9) { // ORBIT_REVEAL
        // Smooth 5-10 degree orbit to reveal depth
        orbitAngle.current = THREE.MathUtils.lerp(orbitAngle.current, 0.15, delta * 0.5)
        cameraRef.current.position.x = THREE.MathUtils.lerp(cameraRef.current.position.x, Math.sin(orbitAngle.current) * 8, delta * 1.5)
        cameraRef.current.position.z = THREE.MathUtils.lerp(cameraRef.current.position.z, Math.cos(orbitAngle.current) * 8, delta * 1.5)
        cameraRef.current.lookAt(0, -0.5, 0)
      } else {
        // Default eye-level centered position
        cameraRef.current.position.z = THREE.MathUtils.lerp(cameraRef.current.position.z, 8, delta * 2)
        cameraRef.current.position.x = THREE.MathUtils.lerp(cameraRef.current.position.x, 0, delta * 2)
        cameraRef.current.position.y = THREE.MathUtils.lerp(cameraRef.current.position.y, 0, delta * 2)
        cameraRef.current.lookAt(0, -0.5, 0)
      }
    }

    // 2. Bag Animation
    if (stateIndex >= 2) { // BAG_OPEN
      bagOpenProgress.current = THREE.MathUtils.lerp(bagOpenProgress.current, 1, delta * 2)
    } else {
      bagOpenProgress.current = THREE.MathUtils.lerp(bagOpenProgress.current, 0, delta * 2)
    }

    // 3. Sequential Emerge Animations
    const smoothEmerge = (ref: React.MutableRefObject<THREE.Vector3>, target: THREE.Vector3, isActive: boolean, speed = 3.5) => {
      if (isActive) {
        // Framerate-independent smooth damping
        ref.current.x = THREE.MathUtils.damp(ref.current.x, target.x, speed, delta)
        ref.current.y = THREE.MathUtils.damp(ref.current.y, target.y, speed, delta)
        ref.current.z = THREE.MathUtils.damp(ref.current.z, target.z, speed, delta)
      }
    }

    smoothEmerge(tshirtPos, targets.tshirt, stateIndex >= 3, 2.5)
    smoothEmerge(hoodiePos, targets.hoodie, stateIndex >= 4, 2.2)
    smoothEmerge(jeansPos, targets.jeans, stateIndex >= 5, 2.0)
    smoothEmerge(jacketPos, targets.jacket, stateIndex >= 6, 1.8)
    smoothEmerge(sneakersPos, targets.sneakers, stateIndex >= 7, 2.4)
    smoothEmerge(accessoryPos, targets.accessory, stateIndex >= 8, 2.0)
  })

  // Colors based on premium minimal Gen-Z aesthetic
  // Warm off-white #FAFAF7 bg, subtle pink #FF5C8A accents, near black #111111
  
  return (
    <>
      <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 0, 7.5]} fov={42} /> {/* Slightly wider FOV for better framing */}
      
      {/* Soft Cinematic Studio Lighting */}
      {/* Soft Key Light from upper-left */}
      <spotLight position={[-6, 8, 6]} angle={0.5} penumbra={1} intensity={2.5} color="#ffffff" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0001} />
      {/* Subtle Fill Light from right */}
      <directionalLight position={[5, 2, 4]} intensity={0.8} color="#FFEDF2" /> {/* Very subtle warm/pinkish fill */}
      {/* Very Subtle Rim Light */}
      <spotLight position={[0, 5, -8]} angle={0.8} penumbra={1} intensity={2.0} color="#ffffff" />
      {/* Soft ambient illumination */}
      <ambientLight intensity={0.85} color="#FAFAF7" />
      
      {/* Environment for physically based subtle reflections */}
      <Environment preset="studio" environmentIntensity={0.3} />

      {/* Floor for soft contact shadows */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.8, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <shadowMaterial transparent opacity={0.15} /> {/* Extremely soft shadows */}
      </mesh>

      <ShoppingBag3D 
        visible={true}
        position={[0, -1.4, 0]} 
        openProgress={bagOpenProgress.current} 
        scale={1.2}
      />

      <ClothingItem3D type="tshirt" color="#E8E6E1" visible={stateIndex >= 3} targetPosition={tshirtPos.current} baseRotation={[0, 0.1, 0]} />
      <ClothingItem3D type="hoodie" color="#2A2A2A" visible={stateIndex >= 4} targetPosition={hoodiePos.current} baseRotation={[0.1, -0.2, 0]} />
      <ClothingItem3D type="jeans" color="#4A658A" visible={stateIndex >= 5} targetPosition={jeansPos.current} baseRotation={[0.2, 0.1, -0.1]} />
      <ClothingItem3D type="jacket" color="#4A5553" visible={stateIndex >= 6} targetPosition={jacketPos.current} baseRotation={[0, 0, 0]} scale={1.1} />
      <ClothingItem3D type="sneakers" color="#F0F0F0" visible={stateIndex >= 7} targetPosition={sneakersPos.current} baseRotation={[-0.1, -0.3, 0]} />
      <ClothingItem3D type="accessory" color="#111111" visible={stateIndex >= 8} targetPosition={accessoryPos.current} baseRotation={[0.2, 0, -0.2]} scale={0.7} />
    </>
  )
}

// --- ORCHESTRATOR COMPONENT ---
export default function FashionixIntro3D() {
  const [animationState, setAnimationState] = useState<AnimationState>('INTRO')
  const [isRendered, setIsRendered] = useState(false)
  
  useEffect(() => {
    // Check if they've already seen the intro in this session
    // const hasSeenIntro = sessionStorage.getItem('fashionix_intro_seen')
    // if (hasSeenIntro) return; // Disabled for testing/reviewing
    
    setIsRendered(true)
    document.body.style.overflow = 'hidden' // Prevent scrolling during intro
    
    // 8-10 Second Cinematic Sequence
    const sequence: { state: AnimationState, time: number }[] = [
      { state: 'LOGO_FADE', time: 500 },
      { state: 'BAG_OPEN', time: 1800 },
      { state: 'EMERGE_TSHIRT', time: 2600 },
      { state: 'EMERGE_HOODIE', time: 3100 },
      { state: 'EMERGE_JEANS', time: 3600 },
      { state: 'EMERGE_JACKET', time: 4200 },
      { state: 'EMERGE_SNEAKERS', time: 4800 },
      { state: 'EMERGE_ACCESSORY', time: 5400 },
      { state: 'ORBIT_REVEAL', time: 6400 },
      { state: 'CAMERA_PUSH', time: 7800 },
      { state: 'HOMEPAGE_REVEAL', time: 8800 },
      { state: 'COMPLETE', time: 10000 }
    ]

    const timeouts = sequence.map(step => 
      setTimeout(() => setAnimationState(step.state), step.time)
    )

    return () => {
      timeouts.forEach(clearTimeout)
      document.body.style.overflow = 'auto'
    }
  }, [])

  const handleComplete = () => {
    sessionStorage.setItem('fashionix_intro_seen', 'true')
    setAnimationState('COMPLETE')
    setTimeout(() => {
      setIsRendered(false)
      document.body.style.overflow = 'auto'
    }, 1200)
  }

  // Auto-complete logic when timeline reaches end
  useEffect(() => {
    if (animationState === 'COMPLETE') {
      handleComplete()
    }
  }, [animationState])

  if (!isRendered) return null

  // The 3D scene fades out as the homepage is revealed, ensuring smooth transition
  const isTransitioningOut = animationState === 'HOMEPAGE_REVEAL' || animationState === 'COMPLETE'

  return (
    <AnimatePresence>
      {!isRendered ? null : (
        <motion.div
          className="fixed inset-0 z-50 overflow-hidden pointer-events-none"
          initial={{ opacity: 1 }}
          animate={{ opacity: isTransitioningOut ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          {/* Solid background that fades away to reveal website beneath */}
          <motion.div 
            className="absolute inset-0 bg-[#FAFAF7] z-0"
            initial={{ opacity: 1 }}
            animate={{ opacity: isTransitioningOut ? 0 : 1 }}
            transition={{ duration: 1.0, ease: "easeInOut" }}
          />

          {/* Skip Button (Interactive) */}
          <button 
            onClick={handleComplete}
            className="absolute top-8 right-8 z-50 text-xs font-semibold tracking-[0.2em] text-[#111111] opacity-40 hover:opacity-100 transition-opacity pointer-events-auto mix-blend-multiply"
          >
            SKIP INTRO
          </button>

          {/* 2D DOM Logo - Fades in above bag */}
          <AnimatePresence>
            {(animationState === 'LOGO_FADE' || animationState === 'BAG_OPEN') && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: -160 }}
                exit={{ opacity: 0, y: -180 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              >
                <h1 className="text-[#111111] font-bold text-3xl tracking-[0.3em] font-sans">
                  FASHIONIX
                </h1>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 3D Canvas */}
          <motion.div 
            className="absolute inset-0 z-10"
            initial={{ scale: 1 }}
            animate={{ scale: isTransitioningOut ? 1.05 : 1 }} // Slight scale during transition to match camera push
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <Canvas shadows gl={{ antialias: true, alpha: true }}>
              <Suspense fallback={null}>
                <Scene animationState={animationState} />
              </Suspense>
            </Canvas>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

