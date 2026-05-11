import { useRef, useState } from 'react'
import * as THREE from 'three'
import BeadNumber from './BeadNumber'

/**
 * A single rosary bead with a smooth, polished appearance.
 * Clickable — triggers onBeadClick with its world position.
 *
 * @param {Object} props
 * @param {[number, number, number]} props.position - 3D position
 * @param {number} props.radius - Bead radius
 * @param {string} props.color - Override base color
 * @param {boolean} props.isOurFather - Larger Our Father bead
 * @param {number} props.index - Bead index
 * @param {Function} props.onClick - Click callback with world position
 */
export default function Bead({ position, radius = 0.08, color, isOurFather = false, index = 0, onClick, number, label, beadData, labelOffset, isActive }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  const beadRadius = isOurFather ? radius * 1.5 : radius

  const handleClick = (e) => {
    e.stopPropagation()
    if (onClick) {
      // Get world position from the parent group
      const worldPos = new THREE.Vector3()
      e.object.getWorldPosition(worldPos)
      onClick([worldPos.x, worldPos.y, worldPos.z], beadData)
    }
  }

  // Smooth, polished material — rich glossy finish
  const materialProps = isOurFather
    ? {
        color: color || '#d4af6a',
        roughness: 0.05,
        metalness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        reflectivity: 1.0,
        envMapIntensity: 2.0,
        sheen: 0.6,
        sheenColor: new THREE.Color('#f0dbb8'),
        sheenRoughness: 0.15,
        ior: 1.5,
        transmission: 0.02,
        thickness: 0.5,
        emissive: isActive ? '#ffd700' : (hovered ? '#3d2a10' : '#000000'),
        emissiveIntensity: isActive ? 3.5 : (hovered ? 0.4 : 0),
      }
    : {
        color: color || '#c49a6c',
        roughness: 0.08,
        metalness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        reflectivity: 0.9,
        envMapIntensity: 1.6,
        sheen: 0.4,
        sheenColor: new THREE.Color('#e8cba8'),
        sheenRoughness: 0.2,
        ior: 1.45,
        transmission: 0.01,
        thickness: 0.3,
        emissive: isActive ? '#ffd700' : (hovered ? '#3d2a10' : '#000000'),
        emissiveIntensity: isActive ? 3.0 : (hovered ? 0.3 : 0),
      }

  return (
    <group position={position}>
      {/* Main bead sphere */}
      <mesh
        ref={meshRef}
        castShadow
        receiveShadow
        onClick={handleClick}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'default' }}
        scale={hovered ? 1.12 : 1}
      >
        <sphereGeometry args={[beadRadius, 64, 64]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>

      {/* Bead through-hole */}
      <mesh>
        <cylinderGeometry args={[beadRadius * 0.1, beadRadius * 0.1, beadRadius * 2.15, 16]} />
        <meshStandardMaterial color="#1a1008" roughness={0.95} />
      </mesh>

      <BeadNumber number={number} label={label} offset={beadData?.labelOffset || labelOffset || [beadRadius + 0.25, 0, 0]} />
    </group>
  )
}
