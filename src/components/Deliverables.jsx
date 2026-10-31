import { motion } from 'framer-motion';
import { PenTool, Smartphone, Search, MessageCircle, Server, Pencil, Rocket, LifeBuoy, ArrowRight } from 'lucide-react';
import { useT } from '@/lib/i18n';

const ITEMS = [
  { key: 'design', icon: PenTool, color: '#FF0055' },
  { key: 'mobile', icon: Smartphone, color: '#1E90FF' },
  { key: 'seo', icon: Search, color: '#FFB400' },
  { key: 'contact', icon: MessageCircle, color: '#00C2A8' },
  { key: 'domain', icon: Server, color: '#7C3AED' },
  { key: 'edit', icon: Pencil, color: '#FFD600' },
  { key: 'speed', icon: Rocket, color: '#32CD32' },
  { key: 'support', icon: LifeBuoy, color: '#FF4D85' },
];

/** What every website includes, so visitors see what they get before they call. */
export default function Deliverables() {
  const t = useT();
  const d = t.deliverables;

  return (
    <section id="inbegrepen" className="relative py-24 sm:py-32 bg-[#0A0A12] border-y border-white/5 overflow-hidden scroll-mt-20">
      <div className="absolute -left-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[#00C2A8]/10 blur-[140px]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-28">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#00C2A8]">{d.eyebrow}</span>
            <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-white leading-[1.05]">
              {d.titleBefore}
              <span className="text-gradient-rubix">{d.titleGradient}</span>
            </h2>
            <p className="mt-5 text-white/60 text-lg">{d.lead}</p>

            <div className="mt-8 rounded-3xl p-[1px] bg-gradient-to-br from-[#FF0055] via-[#FFD600] to-[#1E90FF]">
              <div className="rounded-[calc(1.5rem-1px)] bg-[#0B0B14] p-6">
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">{d.priceLabel}</div>
                <div className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-white leading-tight">{d.priceTitle}</div>
                <p className="mt-2 text-sm text-white/55 leading-relaxed">{d.priceBody}</p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FF0055] px-5 py-3 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
                >
                  {d.cta} <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>

          <ul className="grid sm:grid-cols-2 gap-4">
            {ITEMS.map((item, i) => {
              const Icon = item.icon;
              const copy = d.items[item.key];
              return (
                <motion.li
                  key={item.key}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
                  className="card-dark rounded-3xl p-6 flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: `${item.color}22`, color: item.color }}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white leading-snug">{copy.title}</h3>
                    <p className="mt-1.5 text-sm text-white/55 leading-relaxed">{copy.desc}</p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
