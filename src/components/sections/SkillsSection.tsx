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
 * 03. Skills section with category filter pills and HUD synced to the 3D orbital constellation.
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
      className="relative flex min-h-screen flex-col justify-between px-4 py-24 sm:px-6 lg:px-10"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            03 / Skills
          </span>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F6FB] sm:text-4xl"
          >
            Interactive Tech Constellation
          </h2>
        </motion.div>

        {/* Category Filter Pills */}
        <div role="tablist" aria-label="Skill categories" className="flex flex-wrap gap-2">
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
                    ? 'bg-[#38BDF8] font-semibold text-[#07090E]'
                    : 'glass-panel text-[#8B95A8] hover:border-[#38BDF8]/40 hover:text-[#F4F6FB]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom HUD: active skill summary + accessible keyboard skill pills */}
      <div className="mx-auto mt-auto w-full max-w-6xl pt-56 sm:pt-72">
        <div className="glass-panel rounded-2xl p-4 sm:p-5">
          <div className="mb-3 flex flex-col justify-between gap-2 border-b border-white/10 pb-3 sm:flex-row sm:items-center">
            <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
              {hoveredSkill ? `${hoveredSkill.name} · ${hoveredSkill.category}` : 'Hover any 3D node or select below'}
            </span>
            <p className="text-xs text-[#8B95A8] sm:text-sm">
              {hoveredSkill
                ? hoveredSkill.summary
                : 'Real stack extracted across Next.js, TypeScript, Supabase, MapLibre GL, and browser APIs.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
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
                  className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors ${
                    isSelected
                      ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#38BDF8]'
                      : 'border-white/10 bg-white/5 text-[#F4F6FB]/85 hover:border-[#38BDF8]/50'
                  }`}
                >
                  {skill.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
