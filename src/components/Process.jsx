import { motion } from 'framer-motion';
import { useT } from '@/lib/i18n';

const STEPS = [
  { key: 'intro', n: '01', color: '#FF0055' },
  { key: 'design', n: '02', color: '#FFB400' },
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
                className="relative card-dark rounded-3xl p-6 overflow-hidden group hover:-translate-y-1 hover:border-white/20 transition-[transform,border-color] duration-300"
              >
                <div className="absolute -bottom-12 -right-8 font-display font-extrabold text-[7rem] leading-none opacity-[0.12] select-none" style={{ color: s.color }} aria-hidden="true">
                  {s.n}
                </div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl font-display font-extrabold text-lg text-white" style={{ background: s.color }} aria-hidden="true">
                  {s.n}
                </div>
                <h3 className="mt-5 font-display font-bold text-xl text-white">
                  <span className="sr-only">{s.n}. </span>
                  {copy.title}
                </h3>
                <p className="mt-2 text-white/60 leading-relaxed relative">{copy.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
