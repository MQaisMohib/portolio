import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { SKILLS, type SkillCategory, type SkillItem } from '../../data/portfolio';

interface SkillsSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeCategory: SkillCategory | 'All';
  hoveredSkillId: string | null;
  onHoverSkill: (skill: SkillItem | null) => void;
  reducedMotion: boolean;
  isMobile: boolean;
  isActiveSection: boolean;
}

interface SkillNodeProps {
  skill: SkillItem;
  isHighlighted: boolean;
  isHovered: boolean;
  showLabel: boolean;
  onHover: (skill: SkillItem | null) => void;
  reducedMotion: boolean;
}

function SkillNode({
  skill,
  isHighlighted,
  isHovered,
  showLabel,
  onHover,
  reducedMotion,
}: SkillNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef(skill.initialAngle);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    if (!reducedMotion && !isHovered) {
      angleRef.current += delta * skill.orbitSpeed;
    }

    const x = Math.cos(angleRef.current) * skill.orbitRadius * 0.72;
    const z = Math.sin(angleRef.current) * skill.orbitRadius * 0.72;
    meshRef.current.position.set(x, skill.yOffset, z);

    const targetScale = isHovered ? 1.45 : isHighlighted ? 1.05 : 0.6;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      reducedMotion ? 1 : 1 - Math.exp(-8 * delta),
    );

    if (!reducedMotion) {
      meshRef.current.rotation.y += delta * 0.8;
      meshRef.current.rotation.x += delta * 0.4;
    }
  });

  const color = isHovered ? '#7DD3FC' : isHighlighted ? '#38BDF8' : '#475569';

  return (
    <mesh
      ref={meshRef}
      position={[
        Math.cos(skill.initialAngle) * skill.orbitRadius * 0.72,
        skill.yOffset,
        Math.sin(skill.initialAngle) * skill.orbitRadius * 0.72,
      ]}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(skill);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        onHover(null);
        document.body.style.cursor = 'auto';
      }}
    >
      <dodecahedronGeometry args={[0.24, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={isHovered ? '#38BDF8' : isHighlighted ? '#0EA5E9' : '#1E293B'}
        emissiveIntensity={isHovered ? 1.8 : isHighlighted ? 0.9 : 0.2}
        metalness={0.5}
        roughness={0.2}
        transparent
        opacity={isHighlighted ? 1 : 0.45}
      />
      {showLabel && (isHovered || isHighlighted) && (
        <Html
          center
          distanceFactor={8}
          position={[0, 0.42, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            className={`whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono text-[11px] tracking-tight transition-colors ${
              isHovered
                ? 'border border-[#38BDF8] bg-[#0B1026]/95 text-[#38BDF8] shadow-[0_0_14px_rgba(56,189,248,0.55)]'
                : 'border border-white/20 bg-[#0B1026]/85 text-[#F4F6FB]'
            }`}
          >
            {skill.name}
          </div>
        </Html>
      )}
    </mesh>
  );
}

/**
 * Interactive 3D orbital constellation positioned alongside the Skills panel.
 */
export default function SkillsScene({
  scrollProgressRef,
  activeCategory,
  hoveredSkillId,
  onHoverSkill,
  reducedMotion,
  isMobile,
  isActiveSection,
}: SkillsSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const scroll = scrollProgressRef.current;
    const active = scroll >= 0.38 && scroll <= 0.66;

    if (groupRef.current) {
      groupRef.current.visible = active;
    }
    if (coreRef.current && !reducedMotion && active) {
      coreRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[isMobile ? 0 : 2.1, isMobile ? 0.8 : -0.1, 0]}
      scale={isMobile ? 0.72 : 1}
    >
      {/* Glowing central core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.65, 2]} />
        <meshStandardMaterial
          color="#1E3A8A"
          emissive="#38BDF8"
          emissiveIntensity={1.1}
          wireframe
        />
      </mesh>

      {/* Orbital rings */}
      {[1.7, 2.25, 2.8].map((radius) => (
        <mesh key={radius} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius - 0.015, radius + 0.015, 64]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.28} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {SKILLS.map((skill) => {
        const isHighlighted = activeCategory === 'All' || skill.category === activeCategory;
        return (
          <SkillNode
            key={skill.id}
            skill={skill}
            isHighlighted={isHighlighted}
            isHovered={hoveredSkillId === skill.id}
            showLabel={isActiveSection}
            onHover={onHoverSkill}
            reducedMotion={reducedMotion}
          />
        );
      })}
    </group>
  );
}
