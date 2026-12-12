import { Component, type ReactNode, Suspense, lazy, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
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
  isSkillsActive: boolean;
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
 * Persistent fixed WebGL Canvas (z-10) layered cleanly above the animated aurora backdrop (z-0)
 * and below the DOM overlay (z-20), with desktop-only Bloom postprocessing.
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
  isSkillsActive,
}: SceneCanvasProps) {
  const webglSupported = useMemo(() => hasWebGLSupport(), []);
  const staticFallback = <div className="webgl-fallback-bg fixed inset-0 z-0" aria-hidden="true" />;
  const enableBloom = !deviceTier.isMobile && !deviceTier.isLowPower && !reducedMotion;

  if (!webglSupported) {
    return staticFallback;
  }

  return (
    <div className="fixed inset-0 z-10" aria-hidden="true">
      <WebGLErrorBoundary fallback={staticFallback}>
        <Canvas
          dpr={deviceTier.dpr}
          camera={{ position: [0, 0, 8.5], fov: 45, near: 0.1, far: 60 }}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
        >
          {/* Studio lighting with cyan & magenta rim highlights */}
          <ambientLight intensity={0.75} color="#C7D2FE" />
          <directionalLight position={[6, 8, 6]} intensity={1.6} color="#F4F6FB" />
          <pointLight position={[-6, 3, 5]} intensity={3.2} color="#38BDF8" distance={26} />
          <pointLight position={[5, -4, 4]} intensity={2.4} color="#C026D3" distance={24} />

          <CameraRig scrollProgressRef={scrollProgressRef} reducedMotion={reducedMotion} />

          <Suspense fallback={null}>
            <HeroScene
              scrollProgressRef={scrollProgressRef}
              particleCount={deviceTier.particleCount}
              reducedMotion={reducedMotion}
              isMobile={deviceTier.isMobile}
            />
            <AboutScene
              scrollProgressRef={scrollProgressRef}
              reducedMotion={reducedMotion}
              isMobile={deviceTier.isMobile}
            />
            <SkillsScene
              scrollProgressRef={scrollProgressRef}
              activeCategory={activeSkillCategory}
              hoveredSkillId={hoveredSkillId}
              onHoverSkill={onHoverSkill}
              reducedMotion={reducedMotion}
              isMobile={deviceTier.isMobile}
              isActiveSection={isSkillsActive}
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

          {enableBloom && (
            <EffectComposer>
              <Bloom mipmapBlur luminanceThreshold={0.9} intensity={0.6} />
            </EffectComposer>
          )}
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
