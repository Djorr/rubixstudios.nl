import { motion } from 'framer-motion';
import { Bot, Globe, Zap, Gamepad2, MessageSquareCode, Layers } from 'lucide-react';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const SERVICES = [
  { key: 'saas', icon: Layers, color: '#FF0055', span: 'lg:col-span-2 lg:row-span-2' },
  { key: 'web', icon: Globe, color: '#00C2A8', span: '' },
  { key: 'bots', icon: MessageSquareCode, color: '#5865F2', span: '' },
  { key: 'games', icon: Gamepad2, color: '#1E90FF', span: '' },
  { key: 'automation', icon: Zap, color: '#FFB400', span: '' },
  { key: 'ai', icon: Bot, color: '#16A34A', span: 'lg:col-span-2' },
];

export default function Services() {
  const t = useT();

  return (
    <section id="diensten" className="relative py-24 sm:py-32 bg-[#FAFBFF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FF0055]">{t.services.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-[#0A0A14] leading-tight">
            {t.services.titleBefore}
            <span className="text-gradient-rubix">{t.services.titleGradient}</span>
          </h2>
          <p className="mt-5 text-[#0A0A14]/60 text-lg">{t.services.lead}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:auto-rows-[220px]">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            const copy = t.services.items[s.key];
            return (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={cn('group relative rounded-3xl card-soft p-6 overflow-hidden hover:-translate-y-1 transition-all duration-300 hover:shadow-xl', s.span)}
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl opacity-25 group-hover:opacity-50 transition-opacity" style={{ background: s.color }} />
                <div className="relative flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${s.color}1a`, color: s.color }}>
                      <Icon size={24} />
                    </div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border" style={{ borderColor: `${s.color}40`, color: s.color }}>
                      {copy.tag}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#0A0A14]">{copy.title}</h3>
                  <p className="mt-2 text-[#0A0A14]/55 leading-relaxed flex-1">{copy.desc}</p>
                  <a
                    href="#contact"
                    className="mt-4 font-mono-tech text-xs flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: s.color }}
                  >
                    {t.services.more}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
