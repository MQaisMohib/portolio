import { motion } from 'framer-motion';
import { ArrowDown, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

interface HeroSectionProps {
  reducedMotion: boolean;
}

/**
 * 01. Hero section overlay framing the 3D "Muhammad Qais" centerpiece.
 */
export function HeroSection({ reducedMotion }: HeroSectionProps) {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col justify-between px-4 pb-10 pt-28 sm:px-6 lg:px-10"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#8B95A8]">
          01 / Hero
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E131E]/70 px-3 py-1 font-mono text-[11px] text-[#8B95A8]">
          <MapPin className="h-3 w-3 text-[#38BDF8]" />
          {PROFILE.location}
        </span>
      </div>

      {/* Central spacer where the 3D Muhammad Qais typography floats */}
      <div className="mx-auto my-auto flex w-full max-w-6xl flex-col items-center pt-36 text-center sm:pt-44">
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-xs uppercase tracking-[0.26em] text-[#38BDF8] sm:text-sm"
        >
          {PROFILE.role}
        </motion.p>

        <motion.h1
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="sr-only"
        >
          {PROFILE.name} — {PROFILE.role}
        </motion.h1>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-xl text-sm leading-relaxed text-[#8B95A8] sm:text-base"
        >
          {PROFILE.bio}
        </motion.p>
      </div>

      {/* Bottom HUD */}
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="glass-panel inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] text-[#F4F6FB]/90">
          <span className="h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
          <span>{PROFILE.availability}</span>
        </div>

        <button
          type="button"
          onClick={scrollToAbout}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#8B95A8] transition-colors hover:text-[#38BDF8]"
        >
          <span>Scroll to Explore</span>
          <ArrowDown className={`h-4 w-4 text-[#38BDF8] ${reducedMotion ? '' : 'animate-bounce'}`} />
        </button>
      </div>
    </section>
  );
}
