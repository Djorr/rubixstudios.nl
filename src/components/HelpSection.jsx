import { motion } from 'framer-motion';
import { Lightbulb, Compass, Wrench, Bot, PiggyBank, HandHeart, ArrowRight } from 'lucide-react';
import { useT } from '@/lib/i18n';

const POINTS = [
  { key: 'advice', icon: Compass, color: '#FF0055' },
  { key: 'start', icon: Lightbulb, color: '#FFB400' },
  { key: 'process', icon: Wrench, color: '#00C2A8' },
  { key: 'ai', icon: Bot, color: '#1E90FF' },
  { key: 'cost', icon: PiggyBank, color: '#16A34A' },
  { key: 'together', icon: HandHeart, color: '#FF3366' },
];

export default function HelpSection() {
  const t = useT();

  return (
    <section className="relative py-24 sm:py-32 bg-white overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-[#FF0055]/8 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#00C2A8]/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FF0055]">{t.help.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-[#0A0A14] leading-tight">
            {t.help.titleBefore}
            <span className="text-gradient-rubix">{t.help.titleGradient}</span>
          </h2>
          <p className="mt-5 text-[#0A0A14]/60 text-lg">{t.help.lead}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {POINTS.map((p, i) => {
            const Icon = p.icon;
            const copy = t.help.points[p.key];
            return (
              <motion.div
                key={p.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
                className="card-soft rounded-3xl p-6 hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${p.color}1a`, color: p.color }}>
                  <Icon size={24} />
                </div>
                <h3 className="mt-4 font-display font-bold text-lg text-[#0A0A14]">{copy.title}</h3>
                <p className="mt-1.5 text-sm text-[#0A0A14]/55 leading-relaxed">{copy.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 rounded-3xl bg-[#0A0A14] p-8 text-center sm:text-left"
        >
          <p className="font-display font-extrabold text-2xl text-white">{t.help.ctaTitle}</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF0055] px-6 py-3.5 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink shrink-0"
          >
            {t.help.ctaButton} <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
