import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Center, Float, Text3D } from '@react-three/drei';
import * as THREE from 'three';

interface HeroSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  particleCount: number;
  reducedMotion: boolean;
  isMobile: boolean;
}

const FONT_URL = `${import.meta.env.BASE_URL}fonts/helvetiker_bold.typeface.json`;

/**
 * Hero 3D centerpiece: extruded 3D typography ("MUHAMMAD QAIS"),
 * orbiting wireframe geometry, and an instanced GPU particle field.
 */
export default function HeroScene({
  scrollProgressRef,
  particleCount,
  reducedMotion,
  isMobile,
}: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const icoRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particleData = useMemo(() => {
    const items: Array<{ x: number; y: number; z: number; scale: number; speed: number; phase: number }> = [];
    for (let i = 0; i < particleCount; i++) {
      const radius = 3.5 + Math.random() * 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      items.push({
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: (Math.random() - 0.5) * 8,
        z: radius * Math.sin(phi) * Math.sin(theta) - 2,
        scale: 0.015 + Math.random() * 0.035,
        speed: 0.2 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return items;
  }, [particleCount]);

  useFrame((state, delta) => {
    const scroll = scrollProgressRef.current;
    // Fade and drift hero out as user scrolls past 0.22
    const visibility = THREE.MathUtils.clamp(1 - (scroll - 0.05) / 0.22, 0, 1);

    if (groupRef.current) {
      groupRef.current.visible = visibility > 0.01;
      const targetScale = 0.75 + visibility * 0.25;
      groupRef.current.scale.setScalar(
        reducedMotion ? targetScale : THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 1 - Math.exp(-6 * delta)),
      );
      groupRef.current.position.y = reducedMotion ? 0 : scroll * 3.5;

      if (!reducedMotion) {
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          state.pointer.x * 0.14,
          1 - Math.exp(-4 * delta),
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          -state.pointer.y * 0.08,
          1 - Math.exp(-4 * delta),
        );
      }
    }

    if (!reducedMotion) {
      if (ringRef.current) {
        ringRef.current.rotation.z += delta * 0.16;
        ringRef.current.rotation.x += delta * 0.08;
      }
      if (icoRef.current) {
        icoRef.current.rotation.y -= delta * 0.22;
        icoRef.current.rotation.x += delta * 0.1;
      }
    }

    if (particlesRef.current) {
      const t = state.clock.elapsedTime;
      for (let i = 0; i < particleData.length; i++) {
        const p = particleData[i];
        const driftY = reducedMotion ? 0 : Math.sin(t * p.speed + p.phase) * 0.18;
        dummy.position.set(p.x, p.y + driftY, p.z);
        dummy.scale.setScalar(p.scale * Math.max(0.2, visibility));
        dummy.updateMatrix();
        particlesRef.current.setMatrixAt(i, dummy.matrix);
      }
      particlesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const textScale = isMobile ? 0.34 : 0.62;

  return (
    <group ref={groupRef} position={[0, 0.3, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.15}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        <Center position={[0, 0.65, 0]}>
          <Text3D
            font={FONT_URL}
            size={textScale}
            height={0.14}
            curveSegments={10}
            bevelEnabled
            bevelThickness={0.02}
            bevelSize={0.015}
            bevelOffset={0}
            bevelSegments={4}
            letterSpacing={0.04}
          >
            MUHAMMAD QAIS
            <meshStandardMaterial
              color="#F4F6FB"
              metalness={0.55}
              roughness={0.25}
              emissive="#0B253A"
              emissiveIntensity={0.35}
            />
          </Text3D>
        </Center>

        {/* Accent geometric halo framing the 3D title */}
        <mesh ref={ringRef} position={[0, 0.45, -1.4]}>
          <torusGeometry args={[isMobile ? 1.85 : 3.1, 0.018, 16, 96]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={1.2}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        <mesh ref={icoRef} position={[isMobile ? 1.5 : 3.4, 1.35, -1.8]}>
          <icosahedronGeometry args={[0.52, 1]} />
          <meshStandardMaterial
            color="#38BDF8"
            wireframe
            emissive="#38BDF8"
            emissiveIntensity={0.6}
          />
        </mesh>
      </Float>

      {/* Instanced GPU particle field */}
      <instancedMesh ref={particlesRef} args={[undefined, undefined, particleData.length]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.55} />
      </instancedMesh>
    </group>
  );
}
