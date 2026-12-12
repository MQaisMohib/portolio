import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

interface ContactSectionProps {
  reducedMotion: boolean;
  onCtaHoverChange: (hovered: boolean) => void;
}

/**
 * 05. Contact section paired with a calm 3D halo scene and glowing CTA.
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
      className="relative flex min-h-screen flex-col justify-between px-4 pb-10 pt-24 sm:px-6 lg:px-10"
    >
      <div className="mx-auto w-full max-w-6xl">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
          05 / Contact
        </span>
      </div>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto my-auto flex w-full max-w-2xl flex-col items-center text-center"
      >
        <h2
          id="contact-heading"
          className="font-display text-3xl font-bold tracking-tight text-[#F4F6FB] sm:text-5xl"
        >
          Let’s Build Something Meaningful.
        </h2>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#8B95A8] sm:text-base">
          Open to software engineering internships, full-stack collaborations, and building interactive web products.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            onMouseEnter={() => onCtaHoverChange(true)}
            onMouseLeave={() => onCtaHoverChange(false)}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#38BDF8] px-6 py-3.5 font-mono text-xs font-semibold text-[#07090E] shadow-[0_0_30px_rgba(56,189,248,0.38)] transition-all hover:bg-[#7DD3FC] hover:shadow-[0_0_40px_rgba(56,189,248,0.6)]"
          >
            <Mail className="h-4 w-4" />
            Say Hello
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="glass-panel inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 font-mono text-xs text-[#F4F6FB] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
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

        <div className="mt-8 flex items-center gap-4">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="glass-panel inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs text-[#8B95A8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#F4F6FB]"
          >
            <Github className="h-4 w-4 text-[#38BDF8]" />
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="glass-panel inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs text-[#8B95A8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#F4F6FB]"
          >
            <Linkedin className="h-4 w-4 text-[#38BDF8]" />
            LinkedIn
          </a>
        </div>
      </motion.div>

      <footer className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 font-mono text-[11px] text-[#8B95A8] sm:flex-row">
        <span>© {new Date().getFullYear()} {PROFILE.name}. Built with React Three Fiber &amp; GSAP.</span>
        <span>{PROFILE.location}</span>
      </footer>
    </section>
  );
}
