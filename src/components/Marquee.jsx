import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { useT } from '@/lib/i18n';

const COLORS = ['#FF0055', '#FFD600', '#00C2A8', '#1E90FF'];

/** Kinetic scroll-velocity reactive marquee strip. */
export default function Marquee() {
  const t = useT();
  const reduced = useReducedMotion();
  const row = [...t.marquee, ...t.marquee];
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVel = useSpring(scrollVelocity, { damping: 45, stiffness: 320 });
  const skewX = useTransform(smoothVel, [-1800, 1800], [-6, 6]);

  return (
    <div className="relative border-y border-white/10 bg-[#0B0B16]/90 py-6 overflow-hidden backdrop-blur-sm">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF0055]/60 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#1E90FF]/60 to-transparent" aria-hidden="true" />
      <motion.div style={reduced ? undefined : { skewX }} className="marquee-track gap-9">
        {row.map((item, i) => (
          <div key={i} className="flex items-center gap-9 shrink-0">
            <span className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-white/95 drop-shadow-[0_0_24px_rgba(255,255,255,0.12)]">
              {item}
            </span>
            <span
              style={{ color: COLORS[i % COLORS.length], textShadow: `0 0 18px ${COLORS[i % COLORS.length]}aa` }}
              className="text-2xl sm:text-3xl"
            >
              ✦
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
