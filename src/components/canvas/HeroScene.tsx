import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface HeroSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  particleCount: number;
  reducedMotion: boolean;
  isMobile: boolean;
}

/**
 * Hero 3D centerpiece: large distorted metallic/iridescent sphere,
 * orbiting cyan & magenta rings, 1,500 sparkle particles, and mouse-follow motion.
 */
export default function HeroScene({
  scrollProgressRef,
  particleCount,
  reducedMotion,
  isMobile,
}: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particleData = useMemo(() => {
    const items: Array<{ x: number; y: number; z: number; scale: number; speed: number; phase: number }> = [];
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.6 + Math.random() * 9.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      items.push({
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: (Math.random() - 0.5) * 8,
        z: radius * Math.sin(phi) * Math.sin(theta) - 1.5,
        scale: 0.018 + Math.random() * 0.038,
        speed: 0.25 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return items;
  }, [particleCount]);

  useFrame((state, delta) => {
    const scroll = scrollProgressRef.current;
    const visibility = THREE.MathUtils.clamp(1 - (scroll - 0.05) / 0.22, 0, 1);

    if (groupRef.current) {
      groupRef.current.visible = visibility > 0.01;
      const baseScale = isMobile ? 0.68 : 1.0;
      const targetScale = baseScale * (0.75 + visibility * 0.25);
      groupRef.current.scale.setScalar(
        reducedMotion
          ? targetScale
          : THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 1 - Math.exp(-6 * delta)),
      );

      const baseY = isMobile ? 1.4 : 0;
      groupRef.current.position.y = reducedMotion ? baseY : baseY + scroll * 3.2;

      if (!reducedMotion) {
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          state.pointer.x * 0.3,
          1 - Math.exp(-4 * delta),
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          -state.pointer.y * 0.2,
          1 - Math.exp(-4 * delta),
        );
      }
    }

    if (!reducedMotion) {
      if (ring1Ref.current) {
        ring1Ref.current.rotation.z += delta * 0.24;
        ring1Ref.current.rotation.x += delta * 0.12;
      }
      if (ring2Ref.current) {
        ring2Ref.current.rotation.y -= delta * 0.28;
        ring2Ref.current.rotation.z -= delta * 0.14;
      }
    }

    if (particlesRef.current) {
      const t = state.clock.elapsedTime;
      for (let i = 0; i < particleData.length; i++) {
        const p = particleData[i];
        const driftY = reducedMotion ? 0 : Math.sin(t * p.speed + p.phase) * 0.2;
        dummy.position.set(p.x, p.y + driftY, p.z);
        dummy.scale.setScalar(p.scale * Math.max(0.25, visibility));
        dummy.updateMatrix();
        particlesRef.current.setMatrixAt(i, dummy.matrix);
      }
      particlesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const centerX = isMobile ? 0 : 2.2;

  return (
    <group>
      <group ref={groupRef} position={[centerX, isMobile ? 1.4 : 0, 0]}>
        <Float
          speed={reducedMotion ? 0 : 1.8}
          rotationIntensity={reducedMotion ? 0 : 0.3}
          floatIntensity={reducedMotion ? 0 : 0.45}
        >
          {/* Distorted metallic/iridescent hero sphere */}
          <mesh>
            <sphereGeometry args={[1.65, 64, 64]} />
            <MeshDistortMaterial
              color="#1E3A8A"
              emissive="#38BDF8"
              emissiveIntensity={0.55}
              metalness={0.85}
              roughness={0.14}
              distort={reducedMotion ? 0 : 0.38}
              speed={reducedMotion ? 0 : 2.1}
            />
          </mesh>

          {/* Inner wireframe shell for crisp geometric contrast */}
          <mesh scale={1.12}>
            <icosahedronGeometry args={[1.65, 2]} />
            <meshBasicMaterial color="#7DD3FC" wireframe transparent opacity={0.18} />
          </mesh>

          {/* Primary cyan orbiting ring */}
          <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.3, 0]}>
            <torusGeometry args={[2.35, 0.035, 16, 100]} />
            <meshStandardMaterial
              color="#38BDF8"
              emissive="#38BDF8"
              emissiveIntensity={1.6}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>

          {/* Secondary magenta orbiting ring */}
          <mesh ref={ring2Ref} rotation={[-Math.PI / 3.5, -0.4, 0.2]}>
            <torusGeometry args={[2.75, 0.025, 16, 100]} />
            <meshStandardMaterial
              color="#C026D3"
              emissive="#C026D3"
              emissiveIntensity={1.4}
              roughness={0.25}
              metalness={0.8}
            />
          </mesh>
        </Float>
      </group>

      {/* Instanced sparkle particle field */}
      <instancedMesh ref={particlesRef} args={[undefined, undefined, particleData.length]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#7DD3FC" transparent opacity={0.7} />
      </instancedMesh>
    </group>
  );
}
