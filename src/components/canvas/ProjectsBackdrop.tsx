import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ProjectsBackdropProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isProjectHovered: boolean;
  reducedMotion: boolean;
}

/**
 * Ambient 3D wireframe terrain grid behind the Projects section
 * that intensifies its cyan glow when a project card is hovered.
 */
export default function ProjectsBackdrop({
  scrollProgressRef,
  isProjectHovered,
  reducedMotion,
}: ProjectsBackdropProps) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state, delta) => {
    const scroll = scrollProgressRef.current;
    const active = scroll >= 0.56 && scroll <= 0.90;

    if (groupRef.current) {
      groupRef.current.visible = active;
      if (active && !reducedMotion) {
        groupRef.current.position.y = -4.2 + Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
      }
    }

    if (materialRef.current && active) {
      const targetOpacity = isProjectHovered ? 0.34 : 0.14;
      materialRef.current.opacity = reducedMotion
        ? targetOpacity
        : THREE.MathUtils.lerp(materialRef.current.opacity, targetOpacity, 1 - Math.exp(-6 * delta));
    }
  });

  return (
    <group ref={groupRef} position={[0, -4.2, -2]} rotation={[-Math.PI / 2.6, 0, 0]}>
      <mesh>
        <planeGeometry args={[22, 16, 28, 20]} />
        <meshBasicMaterial
          ref={materialRef}
          color="#38BDF8"
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>
    </group>
  );
}
