import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import SpotlightCard from '@/components/SpotlightCard';
import Tilt from '@/components/Tilt';
import { useT } from '@/lib/i18n';

const STEPS = [
  { key: 'intro', n: '01', color: '#FF0055' },
  { key: 'design', n: '02', color: '#FFB400' },
  { key: 'build', n: '03', color: '#00C2A8' },
  { key: 'launch', n: '04', color: '#1E90FF' },
];

/** Original Rubix Studios 4-step tactile process cards with scroll-driven progress line. */
export default function Process() {
  const t = useT();
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'center center'] });
  const lineScale = useTransform(scrollYProgress, [0.12, 0.92], [reduced ? 1 : 0, 1]);

  return (
    <section ref={sectionRef} id="proces" className="relative py-14 sm:py-24 lg:py-32 border-t border-white/[0.06] scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-10 sm:mb-14"
        >
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">{t.process.eyebrow}</span>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl text-white leading-[1.08] tracking-tight">
            {t.process.titleBefore}
            <span className="text-gradient-rubix">{t.process.titleGradient}</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Scroll-driven studio connector line */}
          <div className="hidden lg:block pointer-events-none absolute left-10 right-10 top-12 h-[1.5px] bg-white/[0.08]" aria-hidden="true">
            <motion.div
              style={{ scaleX: lineScale }}
              className="h-full origin-left bg-gradient-to-r from-[#FF0055] via-[#FFD600] via-[#00C2A8] to-[#1E90FF]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map((s, i) => {
              const copy = t.process.steps[s.key];
              return (
                <motion.div
                  key={s.key}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                  whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="h-full"
                >
                  <Tilt max={4} className="h-full">
                    <SpotlightCard
                      color={s.color}
                      className="relative h-full card-dark rounded-3xl p-6 group hover:-translate-y-1 hover:border-white/20 transition-[transform,border-color] duration-300"
                    >
                      <div
                        className="absolute -bottom-10 -right-5 font-display font-extrabold text-[7rem] leading-none opacity-[0.09] select-none transition-transform duration-500 group-hover:scale-105"
                        style={{ color: s.color }}
                        aria-hidden="true"
                      >
                        {s.n}
                      </div>
                      <div
                        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl font-display font-bold text-base text-white transition-transform duration-300 group-hover:scale-105"
                        style={{ backgroundColor: s.color }}
                        aria-hidden="true"
                      >
                        {s.n}
                      </div>
                      <h3 className="mt-5 font-display font-bold text-xl text-white">
                        <span className="sr-only">{s.n}. </span>
                        {copy.title}
                      </h3>
                      <p className="mt-2 text-sm text-white/60 leading-relaxed relative">{copy.desc}</p>
                    </SpotlightCard>
                  </Tilt>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
