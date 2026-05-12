import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, useState, useEffect } from 'react'
import './StartIndicator.css'

/**
 * Animated "Start here" indicator that floats near a target position.
 * Shows a pulsing arrow pointing down at the crucifix.
 *
 * @param {Object} props
 * @param {[number, number, number]} props.position - World position to point at
 * @param {string} props.label - Text label
 */
export default function StartIndicator({ position, label = 'Start here' }) {
  const groupRef = useRef()
  const [visible, setVisible] = useState(true)

  // Gentle bob animation
  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime()
      groupRef.current.position.y = Math.sin(t * 2) * 0.06
    }
  })

  if (!visible) return null

  // Position directly above the crucifix
  const indicatorPos = [
    position[0],
    position[1] + 0.25,
    position[2],
  ]

  return (
    <group ref={groupRef} position={indicatorPos}>
      <Html
        center
        distanceFactor={6}
        zIndexRange={[1, 5]}
        style={{ pointerEvents: 'auto' }}
      >
        <div className="start-indicator" onClick={() => setVisible(false)}>
          <span className="start-indicator-text">{label}</span>
          <div className="start-indicator-arrow">
            <svg width="20" height="28" viewBox="0 0 20 28" fill="none">
              <path
                d="M10 0 L10 20 M3 14 L10 22 L17 14"
                stroke="rgba(212, 165, 116, 0.8)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="start-indicator-pulse" />
        </div>
      </Html>
    </group>
  )
}
