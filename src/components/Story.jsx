import { motion } from 'framer-motion';
import { Gamepad2, Blocks, Globe, MessageSquareCode, Sprout, Layers } from 'lucide-react';
import { useT } from '@/lib/i18n';

const STEPS = [
  { key: 'origin', icon: Gamepad2, color: '#FF0055' },
  { key: 'plugins', icon: Blocks, color: '#FFB400' },
  { key: 'sites', icon: Globe, color: '#00C2A8' },
  { key: 'bots', icon: MessageSquareCode, color: '#5865F2' },
  { key: 'web', icon: Sprout, color: '#16A34A' },
  { key: 'saas', icon: Layers, color: '#1E90FF' },
];

export default function Story() {
  const t = useT();

  return (
    <section id="reis" className="relative py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#00C2A8]">{t.story.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-[#0A0A14] leading-tight">
            {t.story.title1}
            <br />
            <span className="text-gradient-rubix">{t.story.titleGradient}</span>
          </h2>
          <p className="mt-5 text-[#0A0A14]/60 text-lg">{t.story.lead}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const copy = t.story.steps[s.key];
            return (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="relative card-soft rounded-3xl p-6 overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="absolute top-3 right-4 font-mono-tech text-5xl font-extrabold text-black/5 group-hover:text-black/10 transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${s.color}1a`, color: s.color }}>
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 font-display font-bold text-xl text-[#0A0A14]">{copy.title}</h3>
                <p className="mt-2 text-[#0A0A14]/55 leading-relaxed">{copy.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
