import { useFrame, useThree } from '@react-three/fiber'
import { useRef, useEffect } from 'react'
import * as THREE from 'three'

/**
 * Smoothly animates the camera to focus on a target position or reset.
 *
 * @param {Object} props
 * @param {string} props.mode - 'overview', 'focus', or 'free'
 * @param {[number, number, number]|null} props.targetPos - World position to focus on
 * @param {React.RefObject} props.controlsRef - Ref to OrbitControls
 */
export default function CameraController({ mode, targetPos, controlsRef }) {
  const { camera } = useThree()
  const targetVec = useRef(new THREE.Vector3())
  const cameraGoal = useRef(new THREE.Vector3())
  const isAnimating = useRef(false)
  const defaultPos = useRef(new THREE.Vector3(0, 20, 0.01))
  const defaultTarget = useRef(new THREE.Vector3(0, 0, 0))

  useEffect(() => {
    if (mode === 'focus' && targetPos) {
      // Focus on the clicked object
      targetVec.current.set(...targetPos)
      cameraGoal.current.set(
        targetPos[0],
        5.0, // zoom in height
        targetPos[2] + 0.01
      )
      isAnimating.current = true
    } else if (mode === 'overview') {
      // Reset to default overview
      targetVec.current.copy(defaultTarget.current)
      cameraGoal.current.copy(defaultPos.current)
      isAnimating.current = true
    } else if (mode === 'free') {
      // User has manually interacted, stop animating immediately
      isAnimating.current = false
    }
  }, [mode, targetPos])

  useFrame(() => {
    if (!isAnimating.current || !controlsRef.current) return

    const controls = controlsRef.current

    // Smoothly lerp camera position
    camera.position.lerp(cameraGoal.current, 0.05)
    // Smoothly lerp orbit target
    controls.target.lerp(targetVec.current, 0.05)
    controls.update()

    // Stop animating when close enough
    const posDist = camera.position.distanceTo(cameraGoal.current)
    const targetDist = controls.target.distanceTo(targetVec.current)
    if (posDist < 0.01 && targetDist < 0.01) {
      isAnimating.current = false
    }
  })

  return null
}
