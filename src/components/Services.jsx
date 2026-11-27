import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bot, Zap, Globe, Palette, Megaphone, Clapperboard, MessageSquareCode, Check, ArrowRight } from 'lucide-react';
import Cube3D from '@/components/three/Cube3D';
import { useT } from '@/lib/i18n';
import { EXPERTISES } from '@/lib/cube';
import { EXPERTISE_EVENT } from '@/lib/intro';
import { cn } from '@/lib/utils';

const ICONS = {
  branding: Palette,
  web: Globe,
  software: Zap,
  marketing: Megaphone,
  content: Clapperboard,
  ai: Bot,
};

/** The six expertises. Each one is a side of the cube: pointing at a card turns the cube to it. */
export default function Services() {
  const t = useT();
  const s = t.services;
  const [activeKey, setActiveKey] = useState(EXPERTISES[0].key);
  const active = EXPERTISES.find((e) => e.key === activeKey);

  // A side picked in the intro is highlighted here.
  useEffect(() => {
    const onPick = (e) => setActiveKey(e.detail);
    window.addEventListener(EXPERTISE_EVENT, onPick);
    return () => window.removeEventListener(EXPERTISE_EVENT, onPick);
  }, []);

  return (
    <section id="diensten" className="relative py-24 sm:py-32 bg-[#0A0A12] border-y border-white/5 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#00C2A8]">{s.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05]">
            {s.titleBefore}
            <span className="text-gradient-rubix">{s.titleGradient}</span>
          </h2>
          <p className="mt-5 text-white/60 text-lg">{s.lead}</p>
        </div>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-12 items-start">
          {/* The cube: desktop only, sticks while you go through the cards. */}
          <div className="hidden lg:block sticky top-28" aria-hidden="true">
            <div className="relative mx-auto aspect-square w-full max-w-[460px]">
              <div
                className="absolute inset-[18%] rounded-full blur-[90px] opacity-40 transition-colors duration-700"
                style={{ background: active.color }}
              />
              <Cube3D mode="faces" face={active.face} className="absolute inset-0" />
            </div>
            <div className="-mt-2 text-center">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] transition-colors duration-500" style={{ color: active.color }}>
                {s.items[active.key].tag}
              </div>
              <div className="mt-1 font-display font-extrabold text-2xl text-white">{s.items[active.key].title}</div>
              <p className="mt-2 font-mono-tech text-xs text-white/45">{s.hint}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EXPERTISES.map((e, i) => {
              const Icon = ICONS[e.key];
              const copy = s.items[e.key];
              const isActive = e.key === activeKey;
              return (
                <motion.div
                  key={e.key}
                  data-expertise={e.key}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: (i % 2) * 0.07 }}
                  onMouseEnter={() => setActiveKey(e.key)}
                  onFocus={() => setActiveKey(e.key)}
                  className={cn(
                    'group relative rounded-3xl card-dark p-6 sm:p-7 overflow-hidden transition-[transform,border-color] duration-300 hover:-translate-y-1',
                    !isActive && 'hover:border-white/20'
                  )}
                  style={isActive ? { borderColor: `${e.color}99` } : undefined}
                >
                  <div
                    className={cn('absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl transition-opacity', isActive ? 'opacity-40' : 'opacity-15 group-hover:opacity-40')}
                    style={{ background: e.color }}
                    aria-hidden="true"
                  />
                  <div className="relative flex flex-col h-full">
                    <div className="flex items-center justify-between mb-5">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${e.color}22`, color: e.color }}>
                        <Icon size={24} aria-hidden="true" />
                      </div>
                      <span className="font-display font-extrabold text-3xl text-white/10" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-2xl text-white">{copy.title}</h3>
                    <p className="mt-2 text-white/60 leading-relaxed">{copy.desc}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {copy.bullets.map((b) => (
                        <li key={b} className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-white/75">
                          <Check size={12} style={{ color: e.color }} aria-hidden="true" /> {b}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      className="mt-6 self-start font-mono-tech text-xs font-bold hover:underline underline-offset-4"
                      style={{ color: e.color }}
                      aria-label={`${s.more} ${copy.title}`}
                    >
                      {s.more}
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Where it started. Still on the menu, just no longer the headline. */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:px-8">
          <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#5865F2]/15 text-[#8891F7]">
            <MessageSquareCode size={24} aria-hidden="true" />
          </div>
          <div className="flex-1">
            <h3 className="font-display font-bold text-xl text-white">{s.community.title}</h3>
            <p className="mt-1 text-sm text-white/60 leading-relaxed">{s.community.desc}</p>
          </div>
          <Link
            to="/work"
            className="group inline-flex shrink-0 items-center gap-2 font-mono-tech text-xs font-bold text-white/80 hover:text-white"
          >
            {s.community.cta} <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
