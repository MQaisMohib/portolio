import { Component, type ReactNode, Suspense, lazy, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Preload } from '@react-three/drei';
import { CameraRig } from './CameraRig';
import type { DeviceTier } from '../../hooks/useDeviceTier';
import type { SkillCategory, SkillItem } from '../../data/portfolio';

const HeroScene = lazy(() => import('./HeroScene'));
const AboutScene = lazy(() => import('./AboutScene'));
const SkillsScene = lazy(() => import('./SkillsScene'));
const ProjectsBackdrop = lazy(() => import('./ProjectsBackdrop'));
const ContactScene = lazy(() => import('./ContactScene'));

interface SceneCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  deviceTier: DeviceTier;
  reducedMotion: boolean;
  activeSkillCategory: SkillCategory | 'All';
  hoveredSkillId: string | null;
  onHoverSkill: (skill: SkillItem | null) => void;
  isProjectHovered: boolean;
  isCtaHovered: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function hasWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')),
    );
  } catch {
    return false;
  }
}

/**
 * Persistent fixed WebGL Canvas with lazy-loaded 3D scenes,
 * studio noir lighting, and a static CSS fallback if WebGL is unavailable.
 */
export function SceneCanvas({
  scrollProgressRef,
  deviceTier,
  reducedMotion,
  activeSkillCategory,
  hoveredSkillId,
  onHoverSkill,
  isProjectHovered,
  isCtaHovered,
}: SceneCanvasProps) {
  const webglSupported = useMemo(() => hasWebGLSupport(), []);
  const staticFallback = <div className="webgl-fallback-bg fixed inset-0 -z-10" aria-hidden="true" />;

  if (!webglSupported) {
    return staticFallback;
  }

  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <WebGLErrorBoundary fallback={staticFallback}>
        <Canvas
          dpr={deviceTier.dpr}
          camera={{ position: [0, 0, 8], fov: 45, near: 0.1, far: 60 }}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
        >
          <fog attach="fog" args={['#090F1E', 12, 32]} />

          {/* Studio noir lighting */}
          <ambientLight intensity={0.45} color="#162447" />
          <directionalLight position={[6, 8, 6]} intensity={1.15} color="#F4F6FB" />
          <pointLight position={[-6, 3, 4]} intensity={2.5} color="#38BDF8" distance={24} />
          <pointLight position={[4, -5, 2]} intensity={1.6} color="#6366F1" distance={20} />

          {deviceTier.enableEnvironment && <Environment preset="night" />}

          <CameraRig scrollProgressRef={scrollProgressRef} reducedMotion={reducedMotion} />

          <Suspense fallback={null}>
            <HeroScene
              scrollProgressRef={scrollProgressRef}
              particleCount={deviceTier.particleCount}
              reducedMotion={reducedMotion}
              isMobile={deviceTier.isMobile}
            />
            <AboutScene scrollProgressRef={scrollProgressRef} reducedMotion={reducedMotion} />
            <SkillsScene
              scrollProgressRef={scrollProgressRef}
              activeCategory={activeSkillCategory}
              hoveredSkillId={hoveredSkillId}
              onHoverSkill={onHoverSkill}
              reducedMotion={reducedMotion}
            />
            <ProjectsBackdrop
              scrollProgressRef={scrollProgressRef}
              isProjectHovered={isProjectHovered}
              reducedMotion={reducedMotion}
            />
            <ContactScene
              scrollProgressRef={scrollProgressRef}
              isCtaHovered={isCtaHovered}
              reducedMotion={reducedMotion}
            />
            <Preload all />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
