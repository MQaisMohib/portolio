import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface AboutSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isMobile: boolean;
}

/**
 * About 3D depth corridor: floating glass & glowing geometric shapes
 * at staggered Z-depths with scroll parallax beside the narrative.
 */
export default function AboutScene({
  scrollProgressRef,
  reducedMotion,
  isMobile,
}: AboutSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const slab1Ref = useRef<THREE.Mesh>(null);
  const slab2Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const scroll = scrollProgressRef.current;
    const active = scroll >= 0.16 && scroll <= 0.42;

    if (groupRef.current) {
      groupRef.current.visible = active;
    }
    if (!active || reducedMotion) return;

    const local = THREE.MathUtils.clamp((scroll - 0.16) / 0.28, 0, 1);
    const t = state.clock.elapsedTime;

    if (slab1Ref.current) {
      slab1Ref.current.position.z = THREE.MathUtils.lerp(0.8, 1.4, local);
      slab1Ref.current.rotation.y = Math.sin(t * 0.45) * 0.18 - 0.35;
    }
    if (slab2Ref.current) {
      slab2Ref.current.position.z = THREE.MathUtils.lerp(-0.9, -1.6, local);
      slab2Ref.current.rotation.y = Math.cos(t * 0.35) * 0.15 + 0.3;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.35;
      coreRef.current.rotation.x += delta * 0.18;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[isMobile ? 0 : 2.3, isMobile ? -0.3 : -1.2, 0]}
      scale={isMobile ? 0.65 : 1}
    >
      <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={reducedMotion ? 0 : 0.35}>
        {/* Foreground translucent glass slab */}
        <mesh ref={slab1Ref} position={[-0.4, 0.2, 0.8]} rotation={[0.1, -0.35, 0.08]}>
          <boxGeometry args={[2.2, 2.8, 0.12]} />
          <meshPhysicalMaterial
            color="#38BDF8"
            transparent
            opacity={0.28}
            roughness={0.1}
            metalness={0.15}
            clearcoat={1}
            emissive="#0EA5E9"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Mid-depth wireframe architecture plane */}
        <mesh ref={slab2Ref} position={[0.45, -0.15, -0.9]} rotation={[-0.08, 0.3, -0.05]}>
          <boxGeometry args={[2.4, 3.0, 0.08]} />
          <meshStandardMaterial
            color="#C026D3"
            wireframe
            emissive="#C026D3"
            emissiveIntensity={0.85}
          />
        </mesh>

        {/* Glowing crystalline octahedron core */}
        <mesh ref={coreRef} position={[0, 0.1, -0.1]}>
          <octahedronGeometry args={[0.85, 0]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={1.25}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
      </Float>
    </group>
  );
}
