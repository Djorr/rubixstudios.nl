import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/** Minimal hairline top scroll progress bar in subtle Rubix studio tones. */
export default function ArchitecturalChrome() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent" aria-hidden="true">
      <motion.div
        style={{ scaleX: reduced ? scrollYProgress : scaleX }}
        className="h-full origin-left bg-gradient-to-r from-[#FF0055]/85 via-[#FFD600]/80 via-[#00C2A8]/80 to-[#1E90FF]/85"
      />
    </div>
  );
}
