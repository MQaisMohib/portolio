import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

interface HeroSectionProps {
  reducedMotion: boolean;
}

/**
 * 01. Hero section: 12-column split with HTML typography on the left
 * and the 3D distorted sphere centerpiece on the right (above text on <1024px).
 */
export function HeroSection({ reducedMotion }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-center py-24 scroll-mt-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 md:px-10 lg:grid-cols-12 lg:gap-12">
        {/* Text column (left on desktop, below 3D on <1024px) */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto order-2 glass-panel rounded-3xl p-6 sm:p-8 lg:order-1 lg:col-span-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              01 / Hero
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#CBD5E1]">
              <MapPin className="h-3 w-3 text-[#38BDF8]" />
              {PROFILE.location}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-4xl font-bold tracking-tight text-[#F4F6FB] sm:text-5xl lg:text-6xl"
          >
            {PROFILE.name}
          </h1>

          <p className="mt-2 font-mono text-sm uppercase tracking-[0.22em] text-[#38BDF8] sm:text-base">
            {PROFILE.role}
          </p>

          <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            {PROFILE.bio}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#38BDF8] px-5 py-3 font-mono text-xs font-semibold text-[#0B1026] shadow-[0_0_24px_rgba(56,189,248,0.45)] transition-colors hover:bg-[#7DD3FC]"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('about')}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 font-mono text-xs text-[#F4F6FB] transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
            >
              Explore Story
              <ArrowDown className={`h-4 w-4 text-[#38BDF8] ${reducedMotion ? '' : 'animate-bounce'}`} />
            </button>
          </div>
        </motion.div>

        {/* Open 3D viewport stage (right on desktop, above text on <1024px) */}
        <div
          className="order-1 min-h-[260px] sm:min-h-[320px] lg:order-2 lg:col-span-6 lg:min-h-[440px]"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
