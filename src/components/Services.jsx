import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bot, Zap, Globe, Palette, Megaphone, Clapperboard, MessageSquareCode, Check, ArrowRight } from 'lucide-react';
import Cube3D from '@/components/three/Cube3D';
import SpotlightCard from '@/components/SpotlightCard';
import Tilt from '@/components/Tilt';
import { useT } from '@/lib/i18n';
import { EXPERTISES } from '@/lib/cube';
import { SERVICE_SLUG_BY_EXPERTISE } from '@/lib/site';
import { cn } from '@/lib/utils';

const ICONS = {
  branding: Palette,
  web: Globe,
  software: Zap,
  marketing: Megaphone,
  content: Clapperboard,
  ai: Bot,
};

/**
 * The six expertises. Each one is a side of the 3D Rubik's cube:
 * both scrolling past the cards AND hovering/focusing turns the sticky 3D cube to that face.
 */
export default function Services() {
  const t = useT();
  const s = t.services;
  const reduced = useReducedMotion();
  const [activeKey, setActiveKey] = useState(EXPERTISES[0].key);
  const active = EXPERTISES.find((e) => e.key === activeKey);
  const cardRefs = useRef({});
  const hoverLockRef = useRef(false);

  // Scroll-driven cube rotation: only run on desktop (lg+) where the 3D cube is actually visible.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(min-width: 1024px)').matches) {
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (hoverLockRef.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const key = visible?.target?.getAttribute('data-expertise');
        if (key) setActiveKey(key);
      },
      { rootMargin: '-32% 0px -38% 0px', threshold: [0.2, 0.5, 0.8] }
    );

    Object.values(cardRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="diensten" className="relative py-14 sm:py-24 lg:py-32 bg-[#0A0A12]/88 border-y border-white/5 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={false}
          whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-10 sm:mb-14"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#00C2A8]">{s.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05]">
            {s.titleBefore}
            <span className="text-gradient-rubix">{s.titleGradient}</span>
          </h2>
          <p className="mt-5 text-white/65 text-lg">{s.lead}</p>
        </motion.div>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-12 items-start">
          {/* The sticky 3D Rubik's cube framed by a quiet architectural reticle */}
          <div className="hidden lg:block sticky top-28" aria-hidden="true">
            <div className="relative mx-auto aspect-square w-full max-w-[440px] flex items-center justify-center">
              <div
                className="absolute inset-[18%] rounded-full blur-[95px] opacity-25 transition-colors duration-700"
                style={{ background: active.color }}
              />
              <div className="absolute inset-[10%] rounded-full border border-dashed border-white/[0.11]" />
              <div className="absolute inset-[20%] rounded-full border border-white/[0.06]" />
              <Cube3D mode="faces" face={active.face} className="absolute inset-0 z-10" />
            </div>
            <div className="-mt-2 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1">
                <span className="h-2 w-2 rounded-full transition-colors duration-500" style={{ background: active.color }} />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/75">
                  {s.items[active.key].tag}
                </span>
              </div>
              <div className="mt-2 font-display font-bold text-2xl text-white">{s.items[active.key].title}</div>
              <p className="mt-1.5 font-mono-tech text-xs text-white/45">{s.hint}</p>
            </div>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:[perspective:1000px]"
            onMouseLeave={() => {
              hoverLockRef.current = false;
            }}
          >
            {EXPERTISES.map((e, i) => {
              const Icon = ICONS[e.key];
              const copy = s.items[e.key];
              const isActive = e.key === activeKey;
              return (
                <motion.div
                  key={e.key}
                  ref={(el) => {
                    cardRefs.current[e.key] = el;
                  }}
                  data-expertise={e.key}
                  initial={false}
                  whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
                  onMouseEnter={() => {
                    hoverLockRef.current = true;
                    setActiveKey(e.key);
                  }}
                  onFocus={() => setActiveKey(e.key)}
                  className="h-full"
                >
                  <Tilt max={3} className="h-full">
                    <SpotlightCard
                      color={e.color}
                      className={cn(
                        'group h-full rounded-3xl card-dark p-6 sm:p-7 transition-[transform,border-color] duration-300 hover:-translate-y-0.5',
                        !isActive && 'hover:border-white/20'
                      )}
                      style={isActive ? { borderColor: `${e.color}66` } : undefined}
                    >
                      <div
                        className={cn('pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl transition-opacity duration-500', isActive ? 'opacity-20' : 'opacity-0 group-hover:opacity-20')}
                        style={{ background: e.color }}
                        aria-hidden="true"
                      />
                      <div className="relative flex flex-col h-full">
                        <div className="flex items-center justify-between mb-5">
                          <div
                            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                            style={{ background: `${e.color}22`, color: e.color }}
                          >
                            <Icon size={24} aria-hidden="true" />
                          </div>
                          <span className="font-display font-extrabold text-3xl text-white/15" aria-hidden="true">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-2xl text-white">{copy.title}</h3>
                        <p className="mt-2 text-white/65 leading-relaxed flex-1">{copy.desc}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {copy.bullets.map((b) => (
                            <li key={b} className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-white/80">
                              <Check size={12} style={{ color: e.color }} aria-hidden="true" /> {b}
                            </li>
                          ))}
                        </ul>
                        <Link
                          to={`/diensten/${SERVICE_SLUG_BY_EXPERTISE[e.key]}`}
                          className="mt-6 self-start inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold hover:underline underline-offset-4"
                          style={{ color: e.color }}
                          aria-label={`${t.servicePageUi.cardExplore}: ${copy.title}`}
                        >
                          {t.servicePageUi.cardExplore} <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                      </div>
                    </SpotlightCard>
                  </Tilt>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Where it started. Still on the menu, just no longer the headline. */}
        <SpotlightCard color="#5865F2" className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:px-8 hover:border-[#5865F2]/50 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#5865F2]/20 text-[#8891F7]">
              <MessageSquareCode size={24} aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h3 className="font-display font-bold text-xl text-white">{s.community.title}</h3>
              <p className="mt-1 text-sm text-white/65 leading-relaxed">{s.community.desc}</p>
            </div>
            <Link
              to="/work"
              className="group inline-flex shrink-0 items-center gap-2 font-mono-tech text-xs font-bold text-white/85 hover:text-white"
            >
              {s.community.cta} <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
