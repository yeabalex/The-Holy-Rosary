import { useRef, useState } from 'react'
import { useLoader } from '@react-three/fiber'
import * as THREE from 'three'
import BeadNumber from './BeadNumber'

/**
 * Blessed Virgin Mary Medal (centerpiece).
 * A double-sided circular disc with the BVM texture on the front.
 *
 * @param {Object} props
 * @param {[number, number, number]} props.position
 * @param {number} props.radius - Medal radius
 */
export default function Medal({ position = [0, 0, 0], radius = 0.22, onClick, number, label, beadData, isActive }) {
  const groupRef = useRef()
  const [hovered, setHovered] = useState(false)

  const handleClick = (e) => {
    e.stopPropagation()
    if (onClick) {
      const worldPos = new THREE.Vector3()
      groupRef.current.getWorldPosition(worldPos)
      onClick([worldPos.x, worldPos.y, worldPos.z], beadData)
    }
  }
  const texture = useLoader(THREE.TextureLoader, '/bvm_medal.png')

  // Make sure texture renders well
  texture.colorSpace = THREE.SRGBColorSpace
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.magFilter = THREE.LinearFilter

  return (
    <group ref={groupRef} position={position}>
      {/* Medal body - slightly thick disc */}
      <mesh
        castShadow
        receiveShadow
        onClick={handleClick}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'default' }}
        scale={hovered ? 1.1 : 1}
      >
        <cylinderGeometry args={[radius, radius, 0.025, 64]} />
        <meshPhysicalMaterial
          color="#c9a03c"
          roughness={0.2}
          metalness={0.85}
          clearcoat={0.6}
          clearcoatRoughness={0.15}
          envMapIntensity={1.5}
          emissive={isActive ? '#ffd700' : (hovered ? '#b8860b' : '#000000')}
          emissiveIntensity={isActive ? 3.5 : (hovered ? 0.3 : 0)}
        />
      </mesh>

      {/* Front face - BVM image */}
      <mesh position={[0, 0.014, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[radius * 0.88, 64]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.3}
          metalness={0.6}
          transparent
          side={THREE.FrontSide}
        />
      </mesh>

      {/* Back face - plain gold */}
      <mesh position={[0, -0.014, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[radius * 0.88, 64]} />
        <meshPhysicalMaterial
          color="#b8922e"
          roughness={0.25}
          metalness={0.85}
          clearcoat={0.5}
          clearcoatRoughness={0.2}
        />
      </mesh>

      {/* Bail / loop at top for chain attachment */}
      <mesh position={[0, 0, radius + 0.04]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.04, 0.012, 12, 24]} />
        <meshPhysicalMaterial
          color="#c9a03c"
          roughness={0.2}
          metalness={0.85}
          clearcoat={0.5}
        />
      </mesh>

      {/* Bail at bottom for pendant chain */}
      <mesh position={[0, 0, -(radius + 0.04)]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.04, 0.012, 12, 24]} />
        <meshPhysicalMaterial
          color="#c9a03c"
          roughness={0.2}
          metalness={0.85}
          clearcoat={0.5}
        />
      </mesh>

      <BeadNumber number={number} label={label} offset={[-(radius + 0.25), 0, 0.15]} />
    </group>
  )
}
