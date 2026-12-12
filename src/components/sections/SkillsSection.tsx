import { motion } from 'framer-motion';
import { SKILLS, type SkillCategory, type SkillItem } from '../../data/portfolio';

interface SkillsSectionProps {
  activeCategory: SkillCategory | 'All';
  onCategoryChange: (category: SkillCategory | 'All') => void;
  hoveredSkill: SkillItem | null;
  onHoverSkill: (skill: SkillItem | null) => void;
  reducedMotion: boolean;
}

const CATEGORIES: Array<SkillCategory | 'All'> = ['All', 'Frontend', 'Backend & DB', 'Tools & APIs'];

/**
 * 03. Skills section: 12-column layout with interactive controls on the left
 * and the 3D orbital constellation on the right (above text on <1024px).
 */
export function SkillsSection({
  activeCategory,
  onCategoryChange,
  hoveredSkill,
  onHoverSkill,
  reducedMotion,
}: SkillsSectionProps) {
  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative flex min-h-screen items-center py-24 scroll-mt-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 md:px-10 lg:grid-cols-12 lg:gap-12">
        {/* Controls & skill pills column */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto order-2 glass-panel rounded-3xl p-6 sm:p-8 lg:order-1 lg:col-span-6"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            03 / Skills
          </span>
          <h2
            id="skills-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F6FB] sm:text-4xl lg:text-5xl"
          >
            Interactive Tech Constellation
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            {hoveredSkill
              ? `${hoveredSkill.name}: ${hoveredSkill.summary}`
              : 'Hover any orbiting 3D node or select a technology below to inspect my production stack.'}
          </p>

          {/* Category Filter Pills */}
          <div role="tablist" aria-label="Skill categories" className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(category)}
                  className={`rounded-xl px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? 'bg-[#38BDF8] font-semibold text-[#0B1026]'
                      : 'border border-white/15 bg-white/5 text-[#CBD5E1] hover:border-[#38BDF8]/50 hover:text-[#F4F6FB]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
            {filteredSkills.map((skill) => {
              const isSelected = hoveredSkill?.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onMouseEnter={() => onHoverSkill(skill)}
                  onMouseLeave={() => onHoverSkill(null)}
                  onFocus={() => onHoverSkill(skill)}
                  onBlur={() => onHoverSkill(null)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                    isSelected
                      ? 'border-[#38BDF8] bg-[#38BDF8]/20 text-[#38BDF8]'
                      : 'border-white/15 bg-white/5 text-[#F4F6FB] hover:border-[#38BDF8]/50'
                  }`}
                >
                  {skill.name}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Open 3D orbital constellation stage */}
        <div
          className="order-1 min-h-[260px] sm:min-h-[320px] lg:order-2 lg:col-span-6 lg:min-h-[440px]"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
