import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PageLoaderProps {
  reducedMotion: boolean;
}

/**
 * Brief architectural entrance curtain that reveals the 3D scene.
 */
export function PageLoader({ reducedMotion }: PageLoaderProps) {
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 950);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#07090E]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <span className="font-display text-2xl font-bold tracking-tight text-[#F4F6FB]">
              MQ<span className="text-[#38BDF8]">.</span>
            </span>
            <div className="h-0.5 w-36 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-[#38BDF8]"
              />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B95A8]">
              Initializing Scene
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
