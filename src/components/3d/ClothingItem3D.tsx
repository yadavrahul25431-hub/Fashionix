'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

export type ClothingType = 'tshirt' | 'hoodie' | 'jeans' | 'jacket' | 'sneakers' | 'accessory'

interface ClothingItem3DProps {
  type: ClothingType
  color: string
  targetPosition?: THREE.Vector3
  baseRotation?: [number, number, number]
  scale?: number
  delay?: number
  visible?: boolean
}

export function ClothingItem3D({ 
  type, 
  color, 
  targetPosition = new THREE.Vector3(0, -1, 0), 
  baseRotation = [0, 0, 0], 
  scale = 1,
  delay = 0,
  visible = true
}: ClothingItem3DProps) {
  const groupRef = useRef<THREE.Group>(null)
  const initialPositionSet = useRef(false)
  
  const randomOffset = useMemo(() => Math.random() * Math.PI * 2, [])
  const swaySpeed = useMemo(() => 0.3 + Math.random() * 0.2, []) // Slower, more elegant sway

  useFrame((state, delta) => {
    if (!groupRef.current || !visible) return
    
    // Smooth cinematic easing to target position
    if (!initialPositionSet.current) {
      groupRef.current.position.copy(targetPosition)
      initialPositionSet.current = true
    } else {
      // Framerate-independent smooth damping
      groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, targetPosition.x, 3.5, delta)
      groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, targetPosition.y, 3.5, delta)
      groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetPosition.z, 3.5, delta)
    }

    const time = state.clock.elapsedTime
    
    // Extremely subtle secondary cloth movement
    // Smooth, slow rotations simulating a very light invisible breeze
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x, 
      baseRotation[0] + Math.sin(time * swaySpeed * 0.8 + randomOffset) * 0.04, 
      delta * 2
    )
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      baseRotation[1] + Math.sin(time * swaySpeed * 0.5 + randomOffset) * 0.03,
      delta * 2
    )
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      baseRotation[2] + Math.cos(time * swaySpeed * 0.6 + randomOffset) * 0.04,
      delta * 2
    )
  })

  // Physically based materials simulating realistic fabrics
  const { primaryMaterial, secondaryMaterial, accentMaterial } = useMemo(() => {
    let roughness = 0.95
    let metalness = 0.0
    
    if (type === 'sneakers') roughness = 0.6 // Leather/rubber
    if (type === 'accessory') { roughness = 0.3; metalness = 0.2 } // Handbag leather/hardware
    if (type === 'jacket') roughness = 0.8 // Structured fabric
    if (type === 'jeans') roughness = 0.9 // Denim

    return {
      primaryMaterial: new THREE.MeshStandardMaterial({ 
        color, 
        roughness,
        metalness,
      }),
      secondaryMaterial: new THREE.MeshStandardMaterial({
        color: type === 'sneakers' ? '#FFFFFF' : '#222222', // Sole for sneakers, dark for others
        roughness: 0.8,
        metalness: 0.1
      }),
      accentMaterial: new THREE.MeshStandardMaterial({
        color: '#FFD700', // Gold/Brass for handbag hardware
        roughness: 0.2,
        metalness: 0.8
      })
    }
  }, [color, type])

  if (!visible) return null

  // Render stylized 3D composed models instead of 2D SVG extrusions
  // This ensures highly robust performance and avoids WebGL Context Loss from Earcut triangulation
  const renderModel = () => {
    switch (type) {
      case 'tshirt':
        return (
          <group scale={scale * 0.8}>
            {/* Torso */}
            <RoundedBox args={[1.5, 2, 0.2]} radius={0.08} material={primaryMaterial} castShadow receiveShadow />
            {/* Left Sleeve */}
            <RoundedBox position={[-0.9, 0.5, 0]} rotation={[0, 0, 0.5]} args={[0.8, 0.6, 0.18]} radius={0.08} material={primaryMaterial} castShadow receiveShadow />
            {/* Right Sleeve */}
            <RoundedBox position={[0.9, 0.5, 0]} rotation={[0, 0, -0.5]} args={[0.8, 0.6, 0.18]} radius={0.08} material={primaryMaterial} castShadow receiveShadow />
            {/* Neck Hole */}
            <mesh position={[0, 1, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.3, 0.3, 0.25, 16]} />
              <primitive object={secondaryMaterial} attach="material" />
            </mesh>
          </group>
        )
      case 'hoodie':
        return (
          <group scale={scale * 0.8}>
            {/* Torso (Thicker) */}
            <RoundedBox args={[1.6, 2.1, 0.35]} radius={0.15} material={primaryMaterial} castShadow receiveShadow />
            {/* Sleeves */}
            <RoundedBox position={[-1, 0.2, 0]} rotation={[0, 0, 0.4]} args={[0.5, 1.8, 0.3]} radius={0.12} material={primaryMaterial} castShadow receiveShadow />
            <RoundedBox position={[1, 0.2, 0]} rotation={[0, 0, -0.4]} args={[0.5, 1.8, 0.3]} radius={0.12} material={primaryMaterial} castShadow receiveShadow />
            {/* Hood */}
            <mesh position={[0, 1.2, -0.1]} castShadow receiveShadow>
              <sphereGeometry args={[0.6, 16, 16, 0, Math.PI * 2, 0, Math.PI / 1.5]} />
              <primitive object={primaryMaterial} attach="material" />
            </mesh>
            {/* Pocket */}
            <RoundedBox position={[0, -0.5, 0.2]} args={[0.8, 0.6, 0.1]} radius={0.05} material={primaryMaterial} castShadow receiveShadow />
          </group>
        )
      case 'jeans':
        return (
          <group scale={scale * 0.8}>
            {/* Waist */}
            <RoundedBox position={[0, 1, 0]} args={[1.4, 0.5, 0.35]} radius={0.08} material={primaryMaterial} castShadow receiveShadow />
            {/* Left Leg */}
            <RoundedBox position={[-0.4, -0.2, 0]} args={[0.55, 2, 0.3]} radius={0.1} material={primaryMaterial} castShadow receiveShadow />
            {/* Right Leg */}
            <RoundedBox position={[0.4, -0.2, 0]} args={[0.55, 2, 0.3]} radius={0.1} material={primaryMaterial} castShadow receiveShadow />
          </group>
        )
      case 'jacket':
        return (
          <group scale={scale * 0.85}>
            {/* Left Panel */}
            <RoundedBox position={[-0.45, 0, 0]} args={[0.7, 2.2, 0.4]} radius={0.1} material={primaryMaterial} castShadow receiveShadow />
            {/* Right Panel */}
            <RoundedBox position={[0.45, 0, 0]} args={[0.7, 2.2, 0.4]} radius={0.1} material={primaryMaterial} castShadow receiveShadow />
            {/* Back Panel */}
            <RoundedBox position={[0, 0, -0.1]} args={[1.6, 2.2, 0.15]} radius={0.05} material={primaryMaterial} castShadow receiveShadow />
            {/* Sleeves */}
            <RoundedBox position={[-1, 0.1, 0]} rotation={[0, 0, 0.3]} args={[0.5, 2, 0.35]} radius={0.1} material={primaryMaterial} castShadow receiveShadow />
            <RoundedBox position={[1, 0.1, 0]} rotation={[0, 0, -0.3]} args={[0.5, 2, 0.35]} radius={0.1} material={primaryMaterial} castShadow receiveShadow />
            {/* Collar */}
            <RoundedBox position={[0, 1.15, -0.1]} args={[1.2, 0.3, 0.25]} radius={0.1} material={primaryMaterial} castShadow receiveShadow />
          </group>
        )
      case 'sneakers':
        return (
          <group scale={scale * 0.7} position={[0, -0.5, 0]}>
            {/* Left Shoe */}
            <group position={[-0.5, 0, 0]}>
              <RoundedBox position={[0, 0, 0.2]} args={[0.6, 0.4, 1.2]} radius={0.15} material={primaryMaterial} castShadow receiveShadow />
              {/* Sole */}
              <RoundedBox position={[0, -0.25, 0.2]} args={[0.65, 0.1, 1.25]} radius={0.02} material={secondaryMaterial} />
              {/* Tongue */}
              <RoundedBox position={[0, 0.2, 0.2]} rotation={[-0.3, 0, 0]} args={[0.4, 0.5, 0.6]} radius={0.1} material={primaryMaterial} castShadow receiveShadow />
            </group>
            {/* Right Shoe */}
            <group position={[0.5, 0, 0]}>
              <RoundedBox position={[0, 0, 0.2]} args={[0.6, 0.4, 1.2]} radius={0.15} material={primaryMaterial} castShadow receiveShadow />
              {/* Sole */}
              <RoundedBox position={[0, -0.25, 0.2]} args={[0.65, 0.1, 1.25]} radius={0.02} material={secondaryMaterial} />
              {/* Tongue */}
              <RoundedBox position={[0, 0.2, 0.2]} rotation={[-0.3, 0, 0]} args={[0.4, 0.5, 0.6]} radius={0.1} material={primaryMaterial} castShadow receiveShadow />
            </group>
          </group>
        )
      case 'accessory':
        // A stylized designer handbag
        return (
          <group scale={scale * 0.8}>
            {/* Bag Body */}
            <RoundedBox position={[0, 0, 0]} args={[1.2, 0.8, 0.5]} radius={0.1} material={primaryMaterial} castShadow receiveShadow />
            {/* Clasp */}
            <RoundedBox position={[0, 0, 0.26]} args={[0.2, 0.2, 0.05]} radius={0.02} material={accentMaterial} />
            {/* Handles */}
            <mesh position={[0, 0.4, 0]} rotation={[0, 0, 0]} castShadow>
              <torusGeometry args={[0.35, 0.04, 16, 32, Math.PI]} />
              <primitive object={primaryMaterial} attach="material" />
            </mesh>
          </group>
        )
      default:
        return null
    }
  }

  return (
    <group ref={groupRef} position={targetPosition} rotation={baseRotation}>
      {renderModel()}
    </group>
  )
}

