import { motion } from 'framer-motion';
import { ABOUT_MILESTONES, PROFILE } from '../../data/portfolio';

interface AboutSectionProps {
  reducedMotion: boolean;
}

/**
 * 02. About section: 12-column grid with narrative & milestones on the left
 * and 3D floating glass shapes on the right (above text on <1024px).
 */
export function AboutSection({ reducedMotion }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex min-h-screen items-center py-24 scroll-mt-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 md:px-10 lg:grid-cols-12 lg:gap-12">
        {/* Narrative & milestones column */}
        <div className="pointer-events-auto order-2 lg:order-1 lg:col-span-6">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel rounded-3xl p-6 sm:p-8"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              02 / About
            </span>
            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F6FB] sm:text-4xl lg:text-5xl"
            >
              Engineering clarity across full-stack systems.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              {PROFILE.extendedBio}
            </p>
          </motion.div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {ABOUT_MILESTONES.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: reducedMotion ? 0 : idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-panel flex flex-col rounded-2xl p-5 transition-colors hover:border-[#38BDF8]/50"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                  {item.label}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#F4F6FB]">
                  {item.title}
                </h3>
                <p className="font-mono text-xs text-[#E2E8F0]">{item.organization}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                  {item.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Open 3D depth corridor stage */}
        <div
          className="order-1 min-h-[240px] sm:min-h-[300px] lg:order-2 lg:col-span-6 lg:min-h-[420px]"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
