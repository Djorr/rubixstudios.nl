import { motion } from 'framer-motion';
import { useT } from '@/lib/i18n';

const STEPS = [
  { key: 'call', n: '01', color: '#FF0055' },
  { key: 'plan', n: '02', color: '#FFB400' },
  { key: 'build', n: '03', color: '#00C2A8' },
  { key: 'launch', n: '04', color: '#1E90FF' },
];

export default function Process() {
  const t = useT();

  return (
    <section id="proces" className="relative py-24 sm:py-32 bg-transparent scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#1E90FF]">{t.process.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-white leading-tight">
            {t.process.titleBefore}
            <span className="text-gradient-rubix">{t.process.titleGradient}</span>
          </h2>
        </div>

        <motion.ol
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col sm:flex-row gap-2.5 sm:gap-1.5"
          aria-label={t.process.timeline.label}
        >
          {t.process.timeline.segments.map((seg) => (
            <li key={seg.day} className="flex items-center gap-3 sm:block min-w-0 sm:[flex:var(--w)]" style={{ '--w': seg.weight }}>
              <div className="h-2 w-10 shrink-0 sm:w-auto rounded-full" style={{ background: seg.color }} />
              <div className="flex items-baseline gap-2 sm:block sm:mt-2 min-w-0">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider shrink-0" style={{ color: seg.color }}>
                  {t.process.timeline.dayPrefix} {seg.day}
                </span>
                <span className="block font-display font-bold text-xs sm:text-sm text-white truncate">{seg.title}</span>
              </div>
            </li>
          ))}
        </motion.ol>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((s, i) => {
            const copy = t.process.steps[s.key];
            return (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative card-dark rounded-3xl p-6 overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="absolute -bottom-12 -right-8 font-display font-extrabold text-[7rem] leading-none opacity-[0.12]" style={{ color: s.color }}>
                  {s.n}
                </div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl font-display font-extrabold text-lg text-white" style={{ background: s.color }}>
                  {s.n}
                </div>
                <h3 className="mt-5 font-display font-bold text-xl text-white">{copy.title}</h3>
                <p className="mt-2 text-white/55 leading-relaxed relative">{copy.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
