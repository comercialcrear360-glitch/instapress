import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Cylinder, Box, Torus } from '@react-three/drei'
import * as THREE from 'three'

// Rodillo de impresión offset 3D
export default function PrintingRoll() {
  const rollRef = useRef(null)
  const roll2Ref = useRef(null)
  const groupRef = useRef(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (rollRef.current) rollRef.current.rotation.z += 0.008
    if (roll2Ref.current) roll2Ref.current.rotation.z -= 0.008
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.3
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.1
    }
  })

  return (
    <group ref={groupRef} position={[2.5, 0, 0]} scale={1.2}>
      {/* Rodillo principal */}
      <mesh ref={rollRef} position={[0, 0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 2.8, 32]} />
        <meshStandardMaterial
          color="#1a1a2e"
          metalness={0.9}
          roughness={0.1}
          envMapIntensity={1}
        />
      </mesh>
      {/* Banda de tinta en el rodillo */}
      <mesh position={[0, 0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 1.2, 32]} />
        <meshStandardMaterial
          color="#ff6000"
          metalness={0.3}
          roughness={0.6}
          emissive="#ff3000"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Rodillo secundario */}
      <mesh ref={roll2Ref} position={[0, -0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 2.8, 32]} />
        <meshStandardMaterial
          color="#e8e8e8"
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>

      {/* Papel entre los rodillos */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.02, 2.6, 1.6]} />
        <meshStandardMaterial color="#f5f0e8" metalness={0} roughness={0.9} />
      </mesh>

      {/* Ejes metálicos */}
      {[-1.5, 1.5].map((x, i) => (
        <mesh key={i} position={[x, 0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.4, 16]} />
          <meshStandardMaterial color="#888" metalness={1} roughness={0.1} />
        </mesh>
      ))}
      {[-1.5, 1.5].map((x, i) => (
        <mesh key={i + 2} position={[x, -0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.4, 16]} />
          <meshStandardMaterial color="#888" metalness={1} roughness={0.1} />
        </mesh>
      ))}

      {/* Marco de la prensa */}
      <mesh position={[-1.6, 0, 0]}>
        <boxGeometry args={[0.12, 2.0, 0.12]} />
        <meshStandardMaterial color="#333" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[1.6, 0, 0]}>
        <boxGeometry args={[0.12, 2.0, 0.12]} />
        <meshStandardMaterial color="#333" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  )
}
