import { Html } from '@react-three/drei'
import './BeadNumber.css'

/**
 * Small floating text/number label above a bead/medal/crucifix.
 *
 * @param {Object} props
 * @param {number} props.number - The prayer order number
 * @param {string} props.label - Optional string label (overrides number if present)
 * @param {[number, number, number]} props.offset - Position offset from parent
 */
export default function BeadNumber({ number, label, offset = [0.15, 0.05, 0] }) {
  if (number == null && !label) return null

  return (
    <group position={offset}>
      <Html center distanceFactor={8} zIndexRange={[1, 5]} style={{ pointerEvents: 'none' }}>
        <div className="bead-number">{label || number}</div>
      </Html>
    </group>
  )
}
