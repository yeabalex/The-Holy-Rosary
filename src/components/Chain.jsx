import { useMemo } from 'react'
import * as THREE from 'three'

/**
 * Renders the chain/string connecting beads.
 * Uses a CatmullRom curve through bead positions to create a smooth tube.
 *
 * @param {Object} props
 * @param {Array<[number, number, number]>} props.points - Array of 3D positions
 * @param {boolean} props.closed - Whether the chain forms a closed loop
 */
export default function Chain({ points, closed = true }) {
  const tubeGeometry = useMemo(() => {
    if (!points || points.length < 2) return null

    const curvePoints = points.map((p) => new THREE.Vector3(...p))
    const curve = new THREE.CatmullRomCurve3(curvePoints, closed, 'catmullrom', 0.5)
    return new THREE.TubeGeometry(curve, points.length * 10, 0.013, 8, closed)
  }, [points, closed])

  if (!tubeGeometry) return null

  return (
    <mesh geometry={tubeGeometry}>
      <meshPhysicalMaterial
        color="#9b8060"
        roughness={0.35}
        metalness={0.45}
        clearcoat={0.6}
        clearcoatRoughness={0.2}
        envMapIntensity={1.2}
      />
    </mesh>
  )
}
