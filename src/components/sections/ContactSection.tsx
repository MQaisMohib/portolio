import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

interface ContactSectionProps {
  reducedMotion: boolean;
  onCtaHoverChange: (hovered: boolean) => void;
}

/**
 * 05. Contact section aligned to the shared max-w-7xl container,
 * framed by the glowing 3D planet and rings.
 */
export function ContactSection({ reducedMotion, onCtaHoverChange }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative flex min-h-screen flex-col justify-between py-24 scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
          05 / Contact
        </span>
      </div>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto mx-auto my-auto w-full max-w-7xl px-6 md:px-10"
      >
        <div className="glass-panel max-w-2xl rounded-3xl p-6 sm:p-10">
          <h2
            id="contact-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#F4F6FB] sm:text-4xl lg:text-5xl"
          >
            Let’s Build Something Meaningful.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            Open to software engineering internships, full-stack collaborations, and building interactive web products.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              onMouseEnter={() => onCtaHoverChange(true)}
              onMouseLeave={() => onCtaHoverChange(false)}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#38BDF8] px-6 py-3.5 font-mono text-xs font-semibold text-[#0B1026] shadow-[0_0_28px_rgba(56,189,248,0.45)] transition-all hover:bg-[#7DD3FC] hover:shadow-[0_0_38px_rgba(56,189,248,0.65)]"
            >
              <Mail className="h-4 w-4" />
              Say Hello
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 font-mono text-xs text-[#F4F6FB] transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#38BDF8]" />
                  Copied Email
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  {PROFILE.email}
                </>
              )}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/50 hover:text-[#F4F6FB]"
            >
              <Github className="h-4 w-4 text-[#38BDF8]" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/50 hover:text-[#F4F6FB]"
            >
              <Linkedin className="h-4 w-4 text-[#38BDF8]" />
              LinkedIn
            </a>
          </div>
        </div>
      </motion.div>

      <footer className="pointer-events-auto mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-2 border-t border-white/15 pt-6 font-mono text-[11px] text-[#CBD5E1] sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {PROFILE.name}. Built with React Three Fiber &amp; GSAP.</span>
          <span>{PROFILE.location}</span>
        </div>
      </footer>
    </section>
  );
}
