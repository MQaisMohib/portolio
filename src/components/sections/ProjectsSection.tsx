import { motion } from 'framer-motion';
import { PROJECTS, type ProjectItem } from '../../data/portfolio';
import { TiltCard } from '../ui/TiltCard';

interface ProjectsSectionProps {
  reducedMotion: boolean;
  isMobile: boolean;
  onSelectProject: (project: ProjectItem, triggerEl: HTMLElement) => void;
  onHoverChange: (hovered: boolean) => void;
}

/**
 * 04. Projects section: 12-column grid of equal-height 3D-tilting cards
 * aligned to the shared max-w-7xl container.
 */
export function ProjectsSection({
  reducedMotion,
  isMobile,
  onSelectProject,
  onHoverChange,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative flex min-h-screen items-center py-24 scroll-mt-20"
    >
      <div className="pointer-events-auto mx-auto w-full max-w-7xl px-6 md:px-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 max-w-2xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            04 / Projects
          </span>
          <h2
            id="projects-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F6FB] sm:text-4xl lg:text-5xl"
          >
            Selected GitHub Builds
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            Real applications engineered with Next.js, TypeScript, Supabase, MapLibre GL, and native browser APIs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.45,
                delay: reducedMotion ? 0 : idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex lg:col-span-4"
            >
              <TiltCard
                project={project}
                reducedMotion={reducedMotion}
                isMobile={isMobile}
                onSelect={onSelectProject}
                onHoverChange={onHoverChange}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
