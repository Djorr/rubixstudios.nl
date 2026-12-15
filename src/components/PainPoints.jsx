import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { HelpCircle, Search, Euro, Ghost, Hand, BrainCircuit, ArrowDown } from 'lucide-react';
import SpotlightCard from '@/components/SpotlightCard';
import Tilt from '@/components/Tilt';
import { useT } from '@/lib/i18n';

const ITEMS = [
  { key: 'start', icon: HelpCircle, color: '#FF0055' },
  { key: 'search', icon: Search, color: '#FF8A00' },
  { key: 'expensive', icon: Euro, color: '#FFD600' },
  { key: 'ghosted', icon: Ghost, color: '#A855F7' },
  { key: 'manual', icon: Hand, color: '#1E90FF' },
  { key: 'ai', icon: BrainCircuit, color: '#00C2A8' },
];

export default function PainPoints() {
  const t = useT();
  const p = t.pain;
  const reduced = useReducedMotion();
  const bannerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: bannerRef, offset: ['start end', 'center center'] });
  const bannerScale = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 0.92, 1]);
  const bannerY = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 40, 0]);

  return (
    <section id="herkenbaar" className="relative py-14 sm:py-24 lg:py-32 overflow-hidden scroll-mt-20 border-t border-dashed border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl mb-10 sm:mb-14"
        >
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">{p.eyebrow}</span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-5xl lg:text-[3.25rem] text-white leading-[1.08] tracking-tight">
            {p.titleBefore}
            <span className="text-white/40">{p.titleGradient}</span>
          </h2>
          <p className="mt-5 text-white/60 text-lg">{p.lead}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ITEMS.map((item, i) => {
            const Icon = item.icon;
            const copy = p.items[item.key];
            return (
              <motion.div
                key={item.key}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 22 }}
                whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.07, ease: 'easeOut' }}
                className="h-full"
              >
                <Tilt max={3} className="h-full">
                  <SpotlightCard
                    color={item.color}
                    className="group h-full card-dark rounded-3xl p-6 sm:p-7 hover:border-white/20 hover:-translate-y-0.5 transition-[transform,border-color] duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105"
                        style={{
                          background: `${item.color}14`,
                          color: item.color,
                          borderColor: `${item.color}33`,
                        }}
                      >
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-lg text-white leading-snug">{copy.title}</h3>
                        <p className="mt-2 text-sm text-white/60 leading-relaxed">{copy.desc}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                </Tilt>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          ref={bannerRef}
          style={{ scale: bannerScale, y: bannerY }}
          className="relative mt-12 overflow-hidden rounded-[2rem] bg-[#0D0E17]/95 px-6 py-10 sm:px-12 sm:py-12 metal-rim flex flex-col md:flex-row md:items-center gap-6 md:gap-10"
        >
          <div className="relative flex-1">
            <p className="font-display font-semibold text-2xl sm:text-4xl text-white tracking-tight">{p.turnTitle}</p>
            <p className="mt-3 text-white/60 text-base sm:text-lg max-w-2xl">{p.turnBody}</p>
          </div>
          <a
            href="#diensten"
            className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-mono-tech text-xs font-bold text-[#07070D] hover:bg-white/90 transition-colors shrink-0"
          >
            {p.turnCta} <ArrowDown size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
