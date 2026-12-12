import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SceneCanvas } from './components/canvas/SceneCanvas';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar, type SectionId } from './components/ui/Navbar';
import { PageLoader } from './components/ui/PageLoader';
import { ProjectModal } from './components/ui/ProjectModal';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ContactSection } from './components/sections/ContactSection';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useDeviceTier } from './hooks/useDeviceTier';
import type { ProjectItem, SkillCategory, SkillItem } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS: SectionId[] = ['hero', 'about', 'skills', 'projects', 'contact'];

export default function App() {
  const reducedMotion = useReducedMotion();
  const deviceTier = useDeviceTier();
  const scrollProgressRef = useRef(0);

  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [activeSkillCategory, setActiveSkillCategory] = useState<SkillCategory | 'All'>('All');
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);
  const [isProjectHovered, setIsProjectHovered] = useState(false);
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: reducedMotion ? false : 1.1,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
    });

    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { threshold: 0.35 },
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      trigger.kill();
      observers.forEach((obs) => obs.disconnect());
    };
  }, [reducedMotion]);

  const handleSelectProject = (project: ProjectItem, triggerEl: HTMLElement) => {
    lastTriggerRef.current = triggerEl;
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  return (
    <div className="relative min-h-screen text-[#F4F6FB]">
      {/* Smooth animated aurora gradient backdrop */}
      <div className="animated-aurora-bg pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden="true">
        <div className="aurora-orb-a absolute -left-32 -top-32 h-[34rem] w-[34rem] rounded-full bg-[#38BDF8]/18 blur-[120px]" />
        <div className="aurora-orb-b absolute -right-24 top-1/3 h-[32rem] w-[32rem] rounded-full bg-[#6366F1]/18 blur-[130px]" />
        <div className="aurora-orb-c absolute -bottom-32 left-1/4 h-[30rem] w-[30rem] rounded-full bg-[#0EA5E9]/14 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(244,246,251,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,246,251,0.5) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <PageLoader reducedMotion={reducedMotion} />
      <CustomCursor reducedMotion={reducedMotion} />

      <SceneCanvas
        scrollProgressRef={scrollProgressRef}
        deviceTier={deviceTier}
        reducedMotion={reducedMotion}
        activeSkillCategory={activeSkillCategory}
        hoveredSkillId={hoveredSkill?.id ?? null}
        onHoverSkill={setHoveredSkill}
        isProjectHovered={isProjectHovered}
        isCtaHovered={isCtaHovered}
      />

      <Navbar activeSection={activeSection} />

      <main className="relative z-10">
        <HeroSection reducedMotion={reducedMotion} />
        <AboutSection reducedMotion={reducedMotion} />
        <SkillsSection
          activeCategory={activeSkillCategory}
          onCategoryChange={setActiveSkillCategory}
          hoveredSkill={hoveredSkill}
          onHoverSkill={setHoveredSkill}
          reducedMotion={reducedMotion}
        />
        <ProjectsSection
          reducedMotion={reducedMotion}
          isMobile={deviceTier.isMobile}
          onSelectProject={handleSelectProject}
          onHoverChange={setIsProjectHovered}
        />
        <ContactSection
          reducedMotion={reducedMotion}
          onCtaHoverChange={setIsCtaHovered}
        />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseModal}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
