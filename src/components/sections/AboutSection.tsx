import { motion } from 'framer-motion';
import { ABOUT_MILESTONES, PROFILE } from '../../data/portfolio';

interface AboutSectionProps {
  reducedMotion: boolean;
}

/**
 * 02. About section with asymmetric layout leaving room for 3D Z-depth parallax layers.
 */
export function AboutSection({ reducedMotion }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex min-h-screen items-center px-4 py-24 sm:px-6 lg:px-10"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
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
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#8B95A8] sm:text-base">
              {PROFILE.bio}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8B95A8] sm:text-base">
              {PROFILE.extendedBio}
            </p>
          </motion.div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {ABOUT_MILESTONES.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: reducedMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-panel rounded-2xl p-5 transition-colors hover:border-[#38BDF8]/40"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                  {item.label}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#F4F6FB]">
                  {item.title}
                </h3>
                <p className="font-mono text-xs text-[#F4F6FB]/75">{item.organization}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#8B95A8] sm:text-sm">
                  {item.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Right column intentionally kept open for the 3D Z-depth parallax layers */}
        <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
      </div>
    </section>
  );
}
