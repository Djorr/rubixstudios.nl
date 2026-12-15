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
    <section id="herkenbaar" className="relative py-24 sm:py-32 overflow-hidden scroll-mt-20">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 h-96 w-[52rem] max-w-full rounded-full bg-[#FF0055]/14 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 26 }}
          whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl mb-14"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FF0055]">{p.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05]">
            {p.titleBefore}
            <span className="text-white/45">{p.titleGradient}</span>
          </h2>
          <p className="mt-5 text-white/65 text-lg">{p.lead}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 [perspective:1000px]">
          {ITEMS.map((item, i) => {
            const Icon = item.icon;
            const copy = p.items[item.key];
            return (
              <motion.div
                key={item.key}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 34, rotateX: 12 }}
                whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: 'easeOut' }}
                className="h-full"
              >
                <Tilt max={5} className="h-full">
                  <SpotlightCard
                    color={item.color}
                    className="group h-full card-dark shine-sweep rounded-3xl p-6 sm:p-7 hover:border-white/25 hover:-translate-y-1 transition-[transform,border-color] duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:scale-110"
                        style={{
                          background: `${item.color}1a`,
                          color: item.color,
                          borderColor: `${item.color}44`,
                        }}
                      >
                        <Icon size={21} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-lg text-white leading-snug">{copy.title}</h3>
                        <p className="mt-2 text-sm text-white/65 leading-relaxed">{copy.desc}</p>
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
          className="border-beam relative mt-12 overflow-hidden rounded-3xl p-[1.5px] shadow-2xl shadow-[#FF0055]/15"
        >
          <div className="shine-sweep relative rounded-[calc(1.5rem-1.5px)] bg-[#0B0B14]/95 px-6 py-10 sm:px-12 sm:py-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-10 overflow-hidden">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FF0055]/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex-1">
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-white">{p.turnTitle}</p>
              <p className="mt-3 text-white/70 text-base sm:text-lg max-w-2xl">{p.turnBody}</p>
            </div>
            <a
              href="#diensten"
              className="group relative inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 font-mono-tech text-sm font-bold text-[#07070D] hover:bg-white/90 hover:scale-[1.03] transition-all shrink-0 shadow-lg shadow-white/10"
            >
              {p.turnCta} <ArrowDown size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
