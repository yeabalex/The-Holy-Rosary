import { ContactShadows, Environment } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Scene lighting, environment, and shadows.
 * Separated from the main app to keep concerns modular.
 */
export default function SceneLighting() {
  return (
    <>
      {/* Background & fog */}
      <color attach="background" args={['#0a0a0f']} />
      <fog attach="fog" args={['#0a0a0f', 14, 30]} />

      {/* Ambient fill */}
      <ambientLight intensity={0.25} />

      {/* Main key light */}
      <directionalLight
        position={[4, 6, 3]}
        intensity={1.8}
        castShadow
        shadow-mapSize={[1024, 1024]}
        color="#fff5e6"
      />

      {/* Warm fill lights */}
      <pointLight position={[-3, 2, -2]} intensity={0.5} color="#c4956a" />
      <pointLight position={[2, -2, 3]} intensity={0.3} color="#8b7355" />
      <pointLight position={[0, 3, 0]} intensity={0.4} color="#d4a574" />

      {/* Rim lights for dramatic edges */}
      <spotLight
        position={[-4, 3, -4]}
        intensity={1.0}
        angle={0.4}
        penumbra={1}
        color="#d4a574"
      />
      <spotLight
        position={[4, 2, -3]}
        intensity={0.6}
        angle={0.5}
        penumbra={1}
        color="#e8c9a0"
      />

      {/* Ground contact shadows */}
      <ContactShadows
        position={[0, -2, 0]}
        opacity={0.3}
        scale={12}
        blur={2.5}
        resolution={512}
        frames={1}
        far={4}
        color="#000000"
      />

      {/* Environment for reflections */}
      <Environment preset="city" environmentIntensity={0.35} />
    </>
  )
}
