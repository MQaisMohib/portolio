import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AboutSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

/**
 * About 3D depth corridor: staggered translucent glass planes and
 * architectural wireframe monoliths that separate on scroll.
 */
export default function AboutScene({ scrollProgressRef, reducedMotion }: AboutSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const layer1Ref = useRef<THREE.Mesh>(null);
  const layer2Ref = useRef<THREE.Mesh>(null);
  const layer3Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const scroll = scrollProgressRef.current;
    const active = scroll >= 0.12 && scroll <= 0.52;

    if (groupRef.current) {
      groupRef.current.visible = active;
    }
    if (!active || reducedMotion) return;

    const local = THREE.MathUtils.clamp((scroll - 0.16) / 0.28, 0, 1);
    const t = state.clock.elapsedTime;

    if (layer1Ref.current) {
      layer1Ref.current.position.x = THREE.MathUtils.lerp(1.2, 2.1, local);
      layer1Ref.current.rotation.y = Math.sin(t * 0.35) * 0.12 - 0.25;
    }
    if (layer2Ref.current) {
      layer2Ref.current.position.x = THREE.MathUtils.lerp(2.0, 1.3, local);
      layer2Ref.current.rotation.y = Math.cos(t * 0.28) * 0.1 + 0.2;
    }
    if (layer3Ref.current) {
      layer3Ref.current.rotation.z += delta * 0.12;
      layer3Ref.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[1.4, -1.5, -2.5]}>
      {/* Front translucent architecture plane */}
      <mesh ref={layer1Ref} position={[1.4, 0.2, 0.5]} rotation={[0, -0.25, 0]}>
        <boxGeometry args={[2.1, 2.8, 0.05]} />
        <meshPhysicalMaterial
          color="#0E1829"
          transparent
          opacity={0.55}
          roughness={0.15}
          metalness={0.2}
          clearcoat={0.8}
        />
      </mesh>

      {/* Mid wireframe grid plane */}
      <mesh ref={layer2Ref} position={[1.8, -0.1, -1.2]} rotation={[0, 0.2, 0]}>
        <planeGeometry args={[2.6, 3.2, 8, 10]} />
        <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.22} />
      </mesh>

      {/* Deep glowing core */}
      <mesh ref={layer3Ref} position={[0.4, 0.3, -2.6]}>
        <octahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial
          color="#38BDF8"
          wireframe
          emissive="#38BDF8"
          emissiveIntensity={0.85}
        />
      </mesh>
    </group>
  );
}
