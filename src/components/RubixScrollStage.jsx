import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowRight, Bot, Check, Cpu, Globe, Palette } from 'lucide-react';
import Cube3D from '@/components/three/Cube3D';
import { useT } from '@/lib/i18n';

const CHAPTER_ICONS = {
  brand: Palette,
  web: Globe,
  software: Cpu,
  ai: Bot,
};

const CHAPTER_SLUGS = {
  brand: 'branding',
  web: 'websites',
  software: 'software',
  ai: 'ai',
};

/**
 * Signature Rubix Studios scroll stage:
 * - On desktop (lg+): scrolling rotates the real 3D Rubik's cube center-stage across 4 studio chapters.
 * - On mobile (< lg): compact interactive 3×3 tactile cube face switcher with zero empty gaps and smooth 60fps transitions.
 */
export default function RubixScrollStage() {
  const t = useT();
  const s = t.cubeStage;
  const reduced = useReducedMotion();
  const trackRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [manualLock, setManualLock] = useState(false);
  const lockTimerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (manualLock) return;
    const next = Math.min(s.chapters.length - 1, Math.max(0, Math.floor(v * s.chapters.length)));
    setActiveIdx((prev) => (prev === next ? prev : next));
  });

  useEffect(() => () => window.clearTimeout(lockTimerRef.current), []);

  const choose = (idx) => {
    setActiveIdx(idx);
    setManualLock(true);
    window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => setManualLock(false), 1200);
  };

  const chapter = s.chapters[activeIdx];
  const Icon = CHAPTER_ICONS[chapter.key] || Palette;

  return (
    <section ref={trackRef} className="relative lg:h-[320vh] border-t border-white/[0.06]">
      <div className="lg:sticky lg:top-0 lg:min-h-[100svh] flex items-center py-14 sm:py-20 lg:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          {/* Header + clickable face selector pills */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 lg:mb-10">
            <div className="max-w-2xl">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">
                {s.eyebrow}
              </span>
              <h2 className="mt-2.5 sm:mt-3 font-display font-bold text-3xl sm:text-5xl text-white leading-[1.08] tracking-tight">
                {s.titleBefore}
                <span className="text-gradient-rubix">{s.titleHighlight}</span>
              </h2>
            </div>

            <div className="grid grid-cols-4 sm:flex sm:flex-wrap items-center gap-2" role="tablist" aria-label={s.scrollHint}>
              {s.chapters.map((ch, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={ch.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => choose(idx)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border px-3 py-2 font-mono-tech text-[11px] font-semibold transition-all duration-300"
                    style={
                      active
                        ? {
                            borderColor: `${ch.color}77`,
                            backgroundColor: `${ch.color}18`,
                            color: '#FFFFFF',
                          }
                        : {
                            borderColor: 'rgba(255,255,255,0.09)',
                            backgroundColor: 'rgba(255,255,255,0.025)',
                            color: 'rgba(255,255,255,0.52)',
                          }
                    }
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: ch.color, opacity: active ? 1 : 0.45 }}
                    />
                    <span>0{idx + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Sculptural Cube Stage on desktop, compact crisp stack on mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr_1fr] gap-6 lg:gap-10 items-center">
            {/* Left: Narrative cross-fade */}
            <div className="lg:min-h-[260px] flex items-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={chapter.key}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: reduced ? 0 : 0.25, ease: 'easeOut' }}
                  className="w-full"
                >
                  <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em]" style={{ color: chapter.color }}>
                    <Icon size={14} aria-hidden="true" />
                    <span>{chapter.tag}</span>
                  </div>

                  <h3 className="mt-3 font-display font-bold text-2xl sm:text-4xl text-white leading-[1.14] tracking-tight">
                    {chapter.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-white/65 leading-relaxed">
                    {chapter.desc}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {chapter.pills.map((pill) => (
                      <li
                        key={pill}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-tech text-[11px] text-white/75"
                      >
                        <Check size={11} style={{ color: chapter.color }} aria-hidden="true" />
                        {pill}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/diensten/${CHAPTER_SLUGS[chapter.key]}`}
                    className="mt-6 inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold hover:underline underline-offset-4"
                    style={{ color: chapter.color }}
                  >
                    {t.servicePageUi.cardExplore} <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Center: Real WebGL 3D Cube on desktop (lg+) */}
            <div className="hidden lg:flex relative mx-auto items-center justify-center w-full max-w-[360px] aspect-square">
              <div
                className="pointer-events-none absolute inset-[16%] rounded-full blur-[90px] opacity-30 transition-colors duration-700"
                style={{ backgroundColor: chapter.color }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-[9%] rounded-full border transition-colors duration-500"
                style={{ borderColor: `${chapter.color}30` }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-[18%] rounded-full border border-dashed border-white/[0.09]"
                aria-hidden="true"
              />
              <Cube3D mode="faces" face={chapter.face} className="relative z-10 w-full h-full" />
            </div>

            {/* Right (and mobile visual telemetry): Calm live telemetry card with sculpted 3×3 Rubix grid */}
            <div className="lg:min-h-[260px] flex items-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`preview-${chapter.key}`}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: reduced ? 0 : 0.25, ease: 'easeOut' }}
                  className="w-full rounded-3xl card-dark metal-rim p-5 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.07]">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/60">
                      {chapter.previewTitle}
                    </span>
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: chapter.color, boxShadow: `0 0 12px ${chapter.color}` }}
                    />
                  </div>

                  {/* Sculpted 3×3 Rubik's face tiles — prominent on mobile, subtle accent on desktop */}
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <div className="grid grid-cols-3 gap-1.5 w-24 sm:w-20" aria-hidden="true">
                      {Array.from({ length: 9 }).map((_, sq) => {
                        const lit = sq % 2 === activeIdx % 2 || sq === 4;
                        return (
                          <span
                            key={sq}
                            className="h-6 sm:h-5 rounded-md border transition-colors duration-500"
                            style={{
                              borderColor: lit ? `${chapter.color}77` : 'rgba(255,255,255,0.08)',
                              backgroundColor: lit ? `${chapter.color}42` : 'rgba(255,255,255,0.03)',
                            }}
                          />
                        );
                      })}
                    </div>
                    <div className="lg:hidden text-right">
                      <div className="font-display text-2xl font-extrabold" style={{ color: chapter.color }}>
                        0{activeIdx + 1}
                        <span className="text-white/25">/04</span>
                      </div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-white/45">
                        Rubix Cube Face
                      </div>
                    </div>
                  </div>

                  <dl className="mt-5 space-y-2.5 sm:space-y-3.5">
                    {chapter.previewStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 sm:px-4 py-2.5"
                      >
                        <dt className="text-xs text-white/50">{stat.label}</dt>
                        <dd className="font-mono-tech text-xs font-semibold text-white text-right">{stat.value}</dd>
                      </div>
                    ))}
                  </dl>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
