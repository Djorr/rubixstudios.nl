import { useEffect, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/** Soft desktop-only neon aurora that follows the cursor across the dark canvas. */
export default function CursorAura() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);
  const x = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    if (reduced) return undefined;
    const mq = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const check = () => setActive(mq.matches);
    check();
    mq.addEventListener('change', check);
    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      mq.removeEventListener('change', check);
      window.removeEventListener('pointermove', onMove);
    };
  }, [rawX, rawY, reduced]);

  const background = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, rgba(255, 0, 85, 0.11), rgba(30, 144, 255, 0.07) 40%, transparent 72%)`;

  if (!active || reduced) return null;
  return <motion.div className="pointer-events-none fixed inset-0 z-[1]" style={{ background }} aria-hidden="true" />;
}
