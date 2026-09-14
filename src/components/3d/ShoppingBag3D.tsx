'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, Text } from '@react-three/drei'
import * as THREE from 'three'

interface ShoppingBag3DProps {
  position?: [number, number, number]
  scale?: number
  openProgress: number // 0 to 1
  visible?: boolean
}

export function ShoppingBag3D({ position = [0, 0, 0], scale = 1, openProgress = 0, visible = true }: ShoppingBag3DProps) {
  const groupRef = useRef<THREE.Group>(null)
  const frontFaceRef = useRef<THREE.Group>(null)
  const backFaceRef = useRef<THREE.Group>(null)
  const handleFrontRef = useRef<THREE.Group>(null)
  const handleBackRef = useRef<THREE.Group>(null)

  // Premium, slightly matte off-white finish
  const { bagMaterial, handleMaterial, innerMaterial } = useMemo(() => ({
    bagMaterial: new THREE.MeshStandardMaterial({ 
      color: '#FAFAF7', 
      roughness: 0.95, // Matte, premium paper
      metalness: 0.0,
    }),
    handleMaterial: new THREE.MeshStandardMaterial({
      color: '#FAFAF7', // Matching off-white, or maybe very subtle contrast
      roughness: 0.9,
      metalness: 0.0
    }),
    innerMaterial: new THREE.MeshStandardMaterial({ 
      color: '#111111', 
      roughness: 0.9 
    })
  }), [])

  useFrame((state, delta) => {
    if (!visible) return
    
    // Very subtle, natural opening
    const easeProgress = 1 - Math.pow(1 - openProgress, 3) // Cubic ease out
    
    if (frontFaceRef.current) {
      // Pivot slightly forward from the bottom
      frontFaceRef.current.rotation.x = THREE.MathUtils.lerp(frontFaceRef.current.rotation.x, easeProgress * 0.08, 0.1)
    }
    if (backFaceRef.current) {
      // Pivot slightly backward from the bottom
      backFaceRef.current.rotation.x = THREE.MathUtils.lerp(backFaceRef.current.rotation.x, -easeProgress * 0.08, 0.1)
    }
    if (handleFrontRef.current) {
      // Handle falls forward naturally
      handleFrontRef.current.rotation.x = THREE.MathUtils.lerp(handleFrontRef.current.rotation.x, easeProgress * -0.4, 0.1)
    }
    if (handleBackRef.current) {
      // Handle falls backward naturally
      handleBackRef.current.rotation.x = THREE.MathUtils.lerp(handleBackRef.current.rotation.x, easeProgress * 0.4, 0.1)
    }
  })

  if (!visible) return null

  // Elegant proportions for a premium fashion retailer bag
  const bagWidth = 2.4
  const bagHeight = 2.8
  const bagDepth = 0.8
  const wallThickness = 0.04

  return (
    <group ref={groupRef} position={position} scale={scale}>
      
      {/* Bottom base */}
      <RoundedBox position={[0, -bagHeight/2, 0]} args={[bagWidth, wallThickness, bagDepth]} radius={0.01} material={bagMaterial} castShadow receiveShadow />
      
      {/* Left Wall */}
      <RoundedBox position={[-bagWidth/2 + wallThickness/2, 0, 0]} args={[wallThickness, bagHeight, bagDepth]} radius={0.01} material={bagMaterial} castShadow receiveShadow />
      
      {/* Right Wall */}
      <RoundedBox position={[bagWidth/2 - wallThickness/2, 0, 0]} args={[wallThickness, bagHeight, bagDepth]} radius={0.01} material={bagMaterial} castShadow receiveShadow />

      {/* Back Wall (Hinged at bottom) */}
      <group position={[0, -bagHeight/2, -bagDepth/2 + wallThickness/2]} ref={backFaceRef}>
        <group position={[0, bagHeight/2, 0]}>
          <RoundedBox args={[bagWidth - wallThickness*2, bagHeight, wallThickness]} radius={0.01} material={bagMaterial} castShadow receiveShadow />
          {/* Back Handle */}
          <group position={[0, bagHeight/2 - 0.2, 0]} ref={handleBackRef}>
            <mesh position={[0, 0.4, 0]} castShadow>
              <torusGeometry args={[0.3, 0.02, 16, 32, Math.PI]} />
              <primitive object={handleMaterial} attach="material" />
            </mesh>
          </group>
        </group>
      </group>

      {/* Front Wall (Hinged at bottom) */}
      <group position={[0, -bagHeight/2, bagDepth/2 - wallThickness/2]} ref={frontFaceRef}>
        <group position={[0, bagHeight/2, 0]}>
          <RoundedBox args={[bagWidth - wallThickness*2, bagHeight, wallThickness]} radius={0.01} material={bagMaterial} castShadow receiveShadow />
          
          {/* FASHIONIX Logo - Clean, Modern, Minimal */}
          <Text 
            position={[0, -0.4, wallThickness/2 + 0.01]} 
            fontSize={0.2} 
            color="#111111" 
            letterSpacing={0.2}
            anchorX="center"
            anchorY="middle"
          >
            FASHIONIX
          </Text>
          
          {/* Front Handle */}
          <group position={[0, bagHeight/2 - 0.2, 0]} ref={handleFrontRef}>
            <mesh position={[0, 0.4, 0]} castShadow>
              <torusGeometry args={[0.3, 0.02, 16, 32, Math.PI]} />
              <primitive object={handleMaterial} attach="material" />
            </mesh>
          </group>
        </group>
      </group>

      {/* Inner depth block to fake darkness inside */}
      <RoundedBox position={[0, -bagHeight/4, 0]} args={[bagWidth - wallThickness*3, bagHeight/2, bagDepth - wallThickness*3]} radius={0.01} material={innerMaterial} receiveShadow />

    </group>
  )
}

