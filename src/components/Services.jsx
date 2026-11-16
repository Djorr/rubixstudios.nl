import { motion } from 'framer-motion';
import { Bot, Zap, MessageSquareCode, Globe, Plug, LineChart, Clapperboard, Check } from 'lucide-react';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const SERVICES = [
  { key: 'web', icon: Globe, color: '#1E90FF', span: 'lg:col-span-2' },
  { key: 'automation', icon: Zap, color: '#FFB400', span: '' },
  { key: 'ai', icon: Bot, color: '#FF0055', span: '' },
  { key: 'forecast', icon: LineChart, color: '#00C2A8', span: '' },
  { key: 'content', icon: Clapperboard, color: '#A855F7', span: '' },
  { key: 'integrations', icon: Plug, color: '#32CD32', span: '' },
  { key: 'community', icon: MessageSquareCode, color: '#5865F2', span: 'lg:col-span-2' },
];

export default function Services() {
  const t = useT();

  return (
    <section id="diensten" className="relative py-24 sm:py-32 bg-[#0A0A12] border-y border-white/5 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#00C2A8]">{t.services.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05]">
            {t.services.titleBefore}
            <span className="text-gradient-rubix">{t.services.titleGradient}</span>
          </h2>
          <p className="mt-5 text-white/60 text-lg">{t.services.lead}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            const copy = t.services.items[s.key];
            return (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
                className={cn('group relative rounded-3xl card-dark p-6 sm:p-7 overflow-hidden transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-white/20', s.span)}
              >
                <div
                  className="absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{ background: s.color }}
                  aria-hidden="true"
                />
                <div className="relative flex flex-col h-full">
                  <div className="flex items-center justify-between mb-5">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${s.color}22`, color: s.color }}>
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border" style={{ borderColor: `${s.color}55`, color: s.color }}>
                      {copy.tag}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white">{copy.title}</h3>
                  <p className="mt-2 text-white/60 leading-relaxed">{copy.desc}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {copy.bullets.map((b) => (
                      <li key={b} className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-white/75">
                        <Check size={12} style={{ color: s.color }} /> {b}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="mt-6 self-start font-mono-tech text-xs font-bold hover:underline underline-offset-4"
                    style={{ color: s.color }}
                    aria-label={`${t.services.more} ${copy.title}`}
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
