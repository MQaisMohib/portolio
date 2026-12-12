import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ProjectsBackdropProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isProjectHovered: boolean;
  reducedMotion: boolean;
}

/**
 * Pulsing 3D wave grid behind the Projects section.
 */
export default function ProjectsBackdrop({
  scrollProgressRef,
  isProjectHovered,
  reducedMotion,
}: ProjectsBackdropProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state, delta) => {
    const scroll = scrollProgressRef.current;
    const active = scroll >= 0.56 && scroll <= 0.92;

    if (groupRef.current) {
      groupRef.current.visible = active;
    }
    if (!active) return;

    if (meshRef.current && !reducedMotion) {
      const pos = meshRef.current.geometry.attributes.position;
      const t = state.clock.elapsedTime;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const wave = Math.sin(x * 0.45 + t * 1.1) * Math.cos(y * 0.45 + t * 0.9) * 0.32;
        pos.setZ(i, wave);
      }
      pos.needsUpdate = true;
    }

    if (materialRef.current) {
      const targetOpacity = isProjectHovered ? 0.42 : 0.22;
      materialRef.current.opacity = reducedMotion
        ? targetOpacity
        : THREE.MathUtils.lerp(materialRef.current.opacity, targetOpacity, 1 - Math.exp(-6 * delta));
    }
  });

  return (
    <group ref={groupRef} position={[0, -3.9, -2.5]} rotation={[-Math.PI / 2.5, 0, 0]}>
      <mesh ref={meshRef}>
        <planeGeometry args={[26, 18, 32, 24]} />
        <meshBasicMaterial
          ref={materialRef}
          color="#38BDF8"
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>
    </group>
  );
}
