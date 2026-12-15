import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { useT } from '@/lib/i18n';

/**
 * Calm architectural frame for the landing page:
 * - Whisper-thin 1px dashed vertical margin rails running down the content grid
 * - Hairline top scroll progress bar
 * - Quiet bottom-right floating pill CTA that appears gently after scrolling past the hero
 */
export default function ArchitecturalChrome() {
  const t = useT();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });
  const [showPill, setShowPill] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowPill(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Continuous calm architectural margin guide lines */}
      <div className="pointer-events-none fixed inset-0 z-[1] hidden lg:block" aria-hidden="true">
        <div className="mx-auto h-full max-w-7xl border-x border-dashed border-white/[0.055]" />
      </div>

      {/* Ultra-thin scroll progress hairline along the top edge */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent" aria-hidden="true">
        <motion.div
          style={{ scaleX: reduced ? scrollYProgress : scaleX }}
          className="h-full origin-left bg-gradient-to-r from-[#FF0055]/80 via-[#1E90FF]/80 to-[#00C2A8]/80"
        />
      </div>

      {/* Quiet bottom-right floating CTA pill */}
      <motion.a
        href="#contact"
        initial={false}
        animate={showPill ? { opacity: 1, y: 0, pointerEvents: 'auto' } : { opacity: 0, y: 14, pointerEvents: 'none' }}
        transition={{ duration: reduced ? 0 : 0.28, ease: 'easeOut' }}
        className="fixed bottom-5 right-5 z-40 hidden sm:inline-flex items-center gap-2.5 rounded-full bg-[#11121B]/95 px-4 py-2.5 text-xs font-medium text-white/90 metal-rim backdrop-blur-md hover:bg-[#171826] hover:text-white transition-colors"
      >
        <MessageSquare size={14} className="text-white/70" aria-hidden="true" />
        <span>{t.floatingCta}</span>
      </motion.a>
    </>
  );
}
