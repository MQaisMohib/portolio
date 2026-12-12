import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ContactSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isCtaHovered: boolean;
  reducedMotion: boolean;
}

/**
 * Calm, slow-breathing 3D halo horizon for the Contact section.
 */
export default function ContactScene({
  scrollProgressRef,
  isCtaHovered,
  reducedMotion,
}: ContactSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const scroll = scrollProgressRef.current;
    const active = scroll >= 0.78;

    if (groupRef.current) {
      groupRef.current.visible = active;
    }
    if (!active || reducedMotion) return;

    const speedMultiplier = isCtaHovered ? 2.1 : 1.0;
    const t = state.clock.elapsedTime;

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.15 * speedMultiplier;
      const breath = 1 + Math.sin(t * 0.8) * 0.03;
      outerRingRef.current.scale.setScalar(breath);
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.22 * speedMultiplier;
      innerRingRef.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.5) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, -6.0, -1]}>
      <mesh ref={outerRingRef} rotation={[Math.PI / 2.8, 0, 0]}>
        <torusGeometry args={[2.6, 0.025, 16, 100]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#38BDF8"
          emissiveIntensity={1.1}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      <mesh ref={innerRingRef} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.7, 0.015, 16, 80]} />
        <meshStandardMaterial
          color="#F4F6FB"
          emissive="#38BDF8"
          emissiveIntensity={0.4}
          transparent
          opacity={0.75}
        />
      </mesh>
    </group>
  );
}
