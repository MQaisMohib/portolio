import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface ContactSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isCtaHovered: boolean;
  reducedMotion: boolean;
}

/**
 * Large slowly rotating glowing planet & dual rings for the Contact section.
 */
export default function ContactScene({
  scrollProgressRef,
  isCtaHovered,
  reducedMotion,
}: ContactSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const planetRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const scroll = scrollProgressRef.current;
    const active = scroll >= 0.78;

    if (groupRef.current) {
      groupRef.current.visible = active;
    }
    if (!active || reducedMotion) return;

    const speedMultiplier = isCtaHovered ? 2.2 : 1.0;
    const t = state.clock.elapsedTime;

    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.18 * speedMultiplier;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.2 * speedMultiplier;
      const breath = 1 + Math.sin(t * 0.9) * 0.03;
      outerRingRef.current.scale.setScalar(breath);
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.28 * speedMultiplier;
      innerRingRef.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.5) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, -6.0, -1.5]}>
      <Float speed={reducedMotion ? 0 : 1.2} floatIntensity={reducedMotion ? 0 : 0.25}>
        <mesh ref={planetRef}>
          <sphereGeometry args={[1.35, 48, 48]} />
          <meshStandardMaterial
            color="#1B1F4B"
            emissive="#38BDF8"
            emissiveIntensity={0.45}
            metalness={0.75}
            roughness={0.22}
          />
        </mesh>

        <mesh ref={outerRingRef} rotation={[Math.PI / 2.8, 0, 0]}>
          <torusGeometry args={[2.8, 0.035, 16, 100]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={1.5}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        <mesh ref={innerRingRef} rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[2.1, 0.02, 16, 80]} />
          <meshStandardMaterial
            color="#C026D3"
            emissive="#C026D3"
            emissiveIntensity={1.25}
            transparent
            opacity={0.85}
          />
        </mesh>
      </Float>
    </group>
  );
}
