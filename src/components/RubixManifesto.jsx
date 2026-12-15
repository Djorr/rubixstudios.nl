import { motion, useReducedMotion } from 'framer-motion';
import ScrollRevealText from '@/components/ScrollRevealText';
import { useT } from '@/lib/i18n';

/**
 * Calm editorial manifesto section inspired by architectural Swiss pacing:
 * generous whitespace, scroll-scrubbed word illumination, and subtle crosshair dividers.
 */
export default function RubixManifesto() {
  const t = useT();
  const m = t.manifesto;
  const reduced = useReducedMotion();

  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top architectural crosshair divider */}
        <div className="relative arch-divider mb-16 sm:mb-20" aria-hidden="true">
          <span className="absolute -left-[5px] -top-[9px] font-mono-tech text-xs text-white/25 select-none">+</span>
          <span className="absolute -right-[5px] -top-[9px] font-mono-tech text-xs text-white/25 select-none">+</span>
        </div>

        <div className="max-w-4xl">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">
            {m.eyebrow}
          </span>

          <ScrollRevealText
            as="h2"
            text={m.statement}
            className="mt-6 font-display font-semibold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.12] tracking-tight text-white"
          />

          <motion.p
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="mt-8 max-w-2xl text-base sm:text-lg text-white/55 leading-relaxed"
          >
            {m.sub}
          </motion.p>
        </div>

        {/* Calm 4-column studio discipline index */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-dashed border-white/[0.09]">
          {m.pillars.map((pillar, i) => (
            <motion.div
              key={pillar.label}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="py-6 sm:pr-6 lg:px-6 first:lg:pl-0 border-b sm:border-b-0 lg:border-r last:border-r-0 border-dashed border-white/[0.08]"
            >
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-white/40">
                {pillar.label}
              </div>
              <div className="mt-2 font-display text-lg font-semibold text-white/90">
                {pillar.value}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
