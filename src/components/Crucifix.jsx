import { useRef, useState } from 'react'
import { useLoader } from '@react-three/fiber'
import * as THREE from 'three'
import BeadNumber from './BeadNumber'

/**
 * St. Benedict Crucifix.
 * Cross shape built from box geometries with the crucifix texture on the front face.
 *
 * @param {Object} props
 * @param {[number, number, number]} props.position
 * @param {number} props.scale - Overall scale multiplier
 */
export default function Crucifix({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, onClick, number, label, beadData, isActive }) {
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
  const texture = useLoader(THREE.TextureLoader, '/BDC_7821_2.png')

  texture.colorSpace = THREE.SRGBColorSpace
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.magFilter = THREE.LinearFilter

  const metalMaterial = {
    color: '#c9a03c',
    roughness: 0.2,
    metalness: 0.85,
    clearcoat: 0.7,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.5,
    emissive: isActive ? '#ffd700' : (hovered ? '#b8860b' : '#000000'),
    emissiveIntensity: isActive ? 3.5 : (hovered ? 0.3 : 0),
  }

  const crossWidth = 0.08 * scale
  const crossDepth = 0.02 * scale
  const verticalHeight = 0.55 * scale
  const horizontalWidth = 0.35 * scale

  // The vertical bar has the top part longer
  const verticalCenter = 0.05 * scale // shifted down so top arm is shorter

  // Offset everything down so the bail (top loop) sits at the group origin.
  // This way the group's position = the chain attachment point.
  const bailOffset = -(verticalHeight / 2 + 0.035 * scale)

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onClick={handleClick}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'default' }}
      scale={hovered ? 1.1 * scale : scale}
    >
      {/* Inner group shifted so bail is at origin */}
      <group position={[0, bailOffset, 0]}>
        {/* Vertical bar */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[crossWidth, verticalHeight, crossDepth]} />
          <meshPhysicalMaterial {...metalMaterial} />
        </mesh>

        {/* Horizontal bar - positioned in upper portion */}
        <mesh position={[0, verticalCenter + 0.06 * scale, 0]} castShadow receiveShadow>
          <boxGeometry args={[horizontalWidth, crossWidth, crossDepth]} />
          <meshPhysicalMaterial {...metalMaterial} />
        </mesh>

        {/* Front face texture - Christ on the cross */}
        <mesh position={[0, 0, crossDepth / 2 + 0.001]}>
          <planeGeometry args={[horizontalWidth, verticalHeight]} />
          <meshStandardMaterial
            map={texture}
            roughness={0.3}
            metalness={0.5}
            transparent
            alphaTest={0.1}
            side={THREE.FrontSide}
          />
        </mesh>

        {/* Back face - plain gold */}
        <mesh position={[0, 0, -(crossDepth / 2 + 0.001)]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[horizontalWidth * 0.2, verticalHeight * 0.8]} />
          <meshPhysicalMaterial
            color="#b8922e"
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>

        {/* Bail / loop at top for chain */}
        <mesh position={[0, verticalHeight / 2 + 0.035 * scale, 0]}>
          <torusGeometry args={[0.03 * scale, 0.01 * scale, 12, 24]} />
          <meshPhysicalMaterial {...metalMaterial} />
        </mesh>

        {/* INRI plaque */}
        <mesh position={[0, verticalCenter + 0.15 * scale, crossDepth / 2 + 0.002]}>
          <planeGeometry args={[0.08 * scale, 0.03 * scale]} />
          <meshStandardMaterial color="#b8922e" roughness={0.25} metalness={0.8} />
        </mesh>
      </group>

      <BeadNumber number={number} label={label} offset={[0.6 * scale, 0, 0]} />
    </group>
  )
}
