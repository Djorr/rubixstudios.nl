import { motion } from 'framer-motion';
import { HelpCircle, Search, Euro, Ghost, Hand, BrainCircuit, ArrowDown } from 'lucide-react';
import { useT } from '@/lib/i18n';

const ITEMS = [
  { key: 'start', icon: HelpCircle },
  { key: 'search', icon: Search },
  { key: 'expensive', icon: Euro },
  { key: 'ghosted', icon: Ghost },
  { key: 'manual', icon: Hand },
  { key: 'ai', icon: BrainCircuit },
];

export default function PainPoints() {
  const t = useT();
  const p = t.pain;

  return (
    <section id="herkenbaar" className="relative py-24 sm:py-32 overflow-hidden scroll-mt-20">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 h-96 w-[48rem] max-w-full rounded-full bg-[#FF0055]/10 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FF0055]">{p.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05]">
            {p.titleBefore}
            <span className="text-white/45">{p.titleGradient}</span>
          </h2>
          <p className="mt-5 text-white/60 text-lg">{p.lead}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ITEMS.map((item, i) => {
            const Icon = item.icon;
            const copy = p.items[item.key];
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group relative card-dark rounded-3xl p-6 sm:p-7 hover:border-[#FF0055]/40 hover:-translate-y-1 transition-[transform,border-color] duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF0055]/10 text-[#FF4D85] ring-1 ring-[#FF0055]/25 transition-colors duration-300 group-hover:bg-[#FF0055]/20">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white leading-snug">{copy.title}</h3>
                    <p className="mt-2 text-sm text-white/60 leading-relaxed">{copy.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-10 overflow-hidden rounded-3xl p-[1px] bg-gradient-to-r from-[#FF0055] via-[#FFD600] to-[#1E90FF]"
        >
          <div className="relative rounded-[calc(1.5rem-1px)] bg-[#0B0B14] px-6 py-10 sm:px-12 sm:py-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <div className="flex-1">
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-white">{p.turnTitle}</p>
              <p className="mt-3 text-white/65 text-base sm:text-lg max-w-2xl">{p.turnBody}</p>
            </div>
            <a
              href="#diensten"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 font-mono-tech text-sm font-bold text-[#07070D] hover:bg-white/90 transition-colors shrink-0"
            >
              {p.turnCta} <ArrowDown size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
