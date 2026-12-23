import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, ArrowUp, Bot, Check, Clapperboard, Globe, Megaphone, Palette, RotateCcw, Sparkles, Zap } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { INTRO_REPLAY_EVENT } from '@/components/RubixIntroCurtain';
import { useI18n } from '@/lib/i18n';
import { trackEvent } from '@/lib/journey';
import { FOUNDERS, LOGO_URL } from '@/lib/site';
import { PROJECTS, pick } from '@/lib/work';
import { cn } from '@/lib/utils';

const TILE_ICONS = {
  branding: Palette,
  web: Globe,
  software: Zap,
  marketing: Megaphone,
  content: Clapperboard,
  ai: Bot,
};

// 9 positions for the 3×3 Rubik's matrix (center = real Rubix Studios logo)
const GRID_SLOTS = [
  { tileIdx: 0, scatter: { x: -24, y: -20, r: -14 } },
  { tileIdx: 1, scatter: { x: 4, y: -28, r: 9 } },
  { tileIdx: 2, scatter: { x: 26, y: -16, r: 16 } },
  { tileIdx: 3, scatter: { x: -28, y: 6, r: -11 } },
  { tileIdx: null, scatter: { x: 0, y: 0, r: 14 } },
  { tileIdx: 4, scatter: { x: 28, y: -4, r: 12 } },
  { tileIdx: 5, scatter: { x: -22, y: 24, r: -15 } },
  { tileIdx: 1, scatter: { x: -4, y: 28, r: 10 } },
  { tileIdx: 0, scatter: { x: 22, y: 22, r: -12 } },
];

/**
 * Interactive scroll-driven "Get to know Rubix Studios" walkthrough:
 * Each scroll chapter transforms the right-hand stage into a bespoke Rubix experience:
 * - 01 Chaos: Scrambled 3×3 tiles + floating real-world bottlenecks.
 * - 02 Studio: Interactive 3-Founder showcase with real portraits, roles & mottos.
 * - 03 Craft: Interactive 3×3 Rubix playground with real logo + matching live portfolio preview.
 * - 04 Outcome: Solved glowing Rubix lockup + animated timeline speed comparison.
 */
export default function RubixStoryWalkthrough() {
  const { t, lang } = useI18n();
  const s = t.storyWalkthrough;
  const reduced = useReducedMotion();

  const trackRef = useRef(null);
  const lockTimerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [manualLock, setManualLock] = useState(false);
  const [selectedTileIdx, setSelectedTileIdx] = useState(0);
  const [selectedFounderIdx, setSelectedFounderIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (manualLock) return;
    const next = Math.min(s.chapters.length - 1, Math.max(0, Math.floor(v * s.chapters.length)));
    setActiveIdx((prev) => (prev === next ? prev : next));
  });

  useEffect(() => () => window.clearTimeout(lockTimerRef.current), []);

  const chooseChapter = (idx) => {
    setActiveIdx(idx);
    setManualLock(true);
    window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => setManualLock(false), 1200);
  };

  const replayIntro = () => {
    window.dispatchEvent(new CustomEvent(INTRO_REPLAY_EVENT));
  };

  const scrollToAnalyzer = () => {
    const el = document.getElementById('hero-idea');
    if (el) {
      document.getElementById('top')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      window.setTimeout(() => el.focus(), 450);
    }
  };

  const chapter = s.chapters[activeIdx];
  const selectedTile = s.tiles[selectedTileIdx] || s.tiles[0];
  const SelectedTileIcon = TILE_ICONS[selectedTile.key] || Sparkles;
  const matchedProject = PROJECTS.find((p) => p.key === selectedTile.projectKey);
  const activeFounder = FOUNDERS[selectedFounderIdx] || FOUNDERS[0];
  const activeFounderCopy = t.founder.members[activeFounder.key];

  return (
    <section
      id="leer-ons-kennen"
      ref={trackRef}
      className="relative lg:h-[440vh] border-t border-white/[0.06] scroll-mt-20"
    >
      {/* Mobile (< lg): calm, natural vertical scroll cards so every chapter is easy to read at your own pace */}
      <div className="lg:hidden py-14 sm:py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 mb-8">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">
                {s.eyebrow}
              </span>
              <h2 className="mt-2.5 font-display font-bold text-3xl sm:text-4xl text-white leading-[1.1] tracking-tight">
                {s.titleBefore}
                <span className="text-gradient-rubix">{s.titleHighlight}</span>
              </h2>
            </div>
            <div>
              <button
                type="button"
                onClick={replayIntro}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 font-mono-tech text-[11px] font-semibold text-white/75 hover:border-white/25 hover:bg-white/10 hover:text-white transition-all"
              >
                <RotateCcw size={13} aria-hidden="true" className="text-[#FF0055]" />
                <span>{s.replayIntro}</span>
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {s.chapters.map((ch) => (
              <motion.article
                key={`mobile-${ch.id}`}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="rounded-3xl card-dark metal-rim p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] font-bold"
                    style={{
                      borderColor: `${ch.color}44`,
                      backgroundColor: `${ch.color}14`,
                      color: ch.color,
                    }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: ch.color }} />
                    {ch.num} · {ch.tag}
                  </span>
                  <span className="font-mono-tech text-[10px] font-semibold" style={{ color: ch.color }}>
                    {ch.metricValue}
                  </span>
                </div>

                <h3 className="mt-4 font-display font-bold text-2xl text-white leading-snug">
                  {ch.title}
                </h3>
                <p className="mt-2.5 text-sm text-white/70 leading-relaxed">{ch.body}</p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {ch.chips.map((chip) => (
                    <li
                      key={chip}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[10px] text-white/80"
                    >
                      <Check size={10} style={{ color: ch.color }} aria-hidden="true" />
                      <span>{chip}</span>
                    </li>
                  ))}
                </ul>

                {/* Interactive founders inside Chapter 02 on mobile */}
                {ch.cubeState === 'aligning' && (
                  <div className="mt-5 pt-4 border-t border-white/[0.08]">
                    <div className="grid grid-cols-3 gap-2">
                      {FOUNDERS.map((person, idx) => {
                        const active = idx === selectedFounderIdx;
                        return (
                          <button
                            key={person.key}
                            type="button"
                            onClick={() => {
                              setSelectedFounderIdx(idx);
                              trackEvent(`Story: oprichter ${person.realName} bekeken`);
                            }}
                            className="flex flex-col items-center rounded-2xl border p-2 text-center transition-all"
                            style={{
                              borderColor: active ? person.accent : 'rgba(255,255,255,0.08)',
                              backgroundColor: active ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.02)',
                            }}
                          >
                            <Image
                              src={person.avatar}
                              alt={person.realName}
                              className="h-14 w-14 rounded-full object-cover object-top ring-1 ring-white/15"
                            />
                            <span className="mt-1.5 font-display text-xs font-bold text-white truncate max-w-full">
                              {person.realName}
                            </span>
                            <span className="font-mono-tech text-[9px]" style={{ color: person.accent }}>
                              {person.handle}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {activeFounderCopy && (
                      <p className="mt-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-xs text-white/75 italic leading-relaxed">
                        {activeFounderCopy.motto}
                      </p>
                    )}
                  </div>
                )}

                {/* Interactive 6-discipline switcher inside Chapter 03 on mobile */}
                {ch.cubeState === 'interactive' && (
                  <div className="mt-5 pt-4 border-t border-white/[0.08]">
                    <div className="grid grid-cols-3 gap-2">
                      {s.tiles.map((tile, idx) => {
                        const Icon = TILE_ICONS[tile.key] || Sparkles;
                        const active = idx === selectedTileIdx;
                        return (
                          <button
                            key={tile.key}
                            type="button"
                            onClick={() => {
                              setSelectedTileIdx(idx);
                              trackEvent(`Story: discipline ${tile.label} bekeken`);
                            }}
                            className="flex flex-col items-center justify-center gap-1 rounded-xl border py-2.5 px-2 transition-all"
                            style={{
                              borderColor: active ? tile.color : `${tile.color}44`,
                              backgroundColor: active ? `${tile.color}2E` : `${tile.color}12`,
                            }}
                          >
                            <Icon size={16} style={{ color: tile.color }} aria-hidden="true" />
                            <span className="font-mono-tech text-[9px] font-bold uppercase text-white/85">
                              {tile.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <div
                      className="mt-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-xs text-white/75 leading-relaxed"
                      style={{ borderLeftWidth: 3, borderLeftColor: selectedTile.color }}
                    >
                      <span className="font-mono-tech text-[10px] font-bold uppercase block mb-0.5" style={{ color: selectedTile.color }}>
                        {selectedTile.label}
                      </span>
                      {selectedTile.note}
                    </div>
                  </div>
                )}

                {/* Direct CTAs on final chapter on mobile */}
                {ch.cubeState === 'solved' && (
                  <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={scrollToAnalyzer}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF0055] px-4 py-2.5 font-mono-tech text-xs font-bold text-white glow-pink"
                    >
                      <Sparkles size={13} aria-hidden="true" />
                      <span>{s.ctaPrimary}</span>
                    </button>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 font-mono-tech text-xs font-bold text-white/85"
                    >
                      <span>{s.ctaSecondary}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop (lg+): sticky 4-chapter scrollytelling stage with generous pacing */}
      <div className="hidden lg:flex lg:sticky lg:top-0 lg:min-h-[100svh] items-center py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          {/* Top header + replay intro button */}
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

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={replayIntro}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 font-mono-tech text-[11px] font-semibold text-white/75 hover:border-white/25 hover:bg-white/10 hover:text-white transition-all"
              >
                <RotateCcw size={13} aria-hidden="true" className="text-[#FF0055]" />
                <span>{s.replayIntro}</span>
              </button>
              <span className="hidden sm:inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.02] px-3.5 py-2 font-mono-tech text-[11px] text-white/45">
                {s.scrollPrompt}
              </span>
            </div>
          </div>

          {/* Main interactive stage: Progress spine + Narrative + Bespoke Chapter Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_1.08fr] gap-6 lg:gap-10 items-center">
            {/* Chapter rail (horizontal pills on mobile, vertical animated spine on desktop) */}
            <div className="flex lg:flex-col items-center gap-2 lg:gap-4 relative" role="tablist" aria-label={s.scrollPrompt}>
              <div className="hidden lg:block absolute left-1/2 top-4 bottom-4 w-[2px] -translate-x-1/2 bg-white/[0.08] rounded-full overflow-hidden">
                <motion.div
                  style={{ scaleY: smoothProgress, transformOrigin: 'top center' }}
                  className="h-full w-full bg-gradient-to-b from-[#FF0055] via-[#1E90FF] via-[#FFD600] to-[#00C2A8]"
                />
              </div>

              {s.chapters.map((ch, idx) => {
                const active = idx === activeIdx;
                const passed = idx < activeIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => chooseChapter(idx)}
                    className={cn(
                      'relative z-10 flex-1 lg:flex-none inline-flex items-center justify-center gap-2 rounded-full lg:h-11 lg:w-11 px-3 py-2 lg:p-0 border font-mono-tech text-xs font-bold transition-all duration-300',
                      active
                        ? 'text-white scale-[1.03]'
                        : passed
                          ? 'border-white/20 bg-[#0D0E17] text-white/80 hover:border-white/35'
                          : 'border-white/10 bg-[#0A0B12] text-white/45 hover:text-white/75'
                    )}
                    style={
                      active
                        ? {
                            borderColor: ch.color,
                            backgroundColor: `${ch.color}22`,
                            boxShadow: `0 0 22px ${ch.color}40`,
                          }
                        : undefined
                    }
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full lg:hidden"
                      style={{ backgroundColor: ch.color, opacity: active ? 1 : 0.4 }}
                    />
                    <span>{ch.num}</span>
                  </button>
                );
              })}
            </div>

            {/* Center-Left: Story chapter narrative */}
            <div className="lg:min-h-[360px] flex items-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={chapter.id}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: reduced ? 0 : 0.28, ease: 'easeOut' }}
                  className="w-full"
                >
                  <div
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-tech text-[11px] uppercase tracking-[0.18em] font-semibold"
                    style={{
                      borderColor: `${chapter.color}44`,
                      backgroundColor: `${chapter.color}14`,
                      color: chapter.color,
                    }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: chapter.color }} />
                    <span>{chapter.num} · {chapter.tag}</span>
                  </div>

                  <h3 className="mt-4 font-display font-bold text-2xl sm:text-4xl text-white leading-[1.12] tracking-tight">
                    {chapter.title}
                  </h3>

                  <p className="mt-3.5 text-sm sm:text-base text-white/65 leading-relaxed">
                    {chapter.body}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {chapter.chips.map((chip) => (
                      <li
                        key={chip}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono-tech text-[11px] text-white/80"
                      >
                        <Check size={11} style={{ color: chapter.color }} aria-hidden="true" />
                        <span>{chip}</span>
                      </li>
                    ))}
                  </ul>

                  {chapter.cubeState === 'solved' && (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={scrollToAnalyzer}
                        className="group inline-flex items-center gap-2 rounded-full bg-[#FF0055] px-5 py-2.5 font-mono-tech text-xs font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
                      >
                        <Sparkles size={13} aria-hidden="true" />
                        <span>{s.ctaPrimary}</span>
                        <ArrowUp size={13} aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5" />
                      </button>
                      <a
                        href="#contact"
                        className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 font-mono-tech text-xs font-bold text-white/85 hover:bg-white/10 hover:text-white transition-all"
                      >
                        <span>{s.ctaSecondary}</span>
                        <ArrowRight size={13} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Bespoke Interactive Visual Stage that transforms per chapter */}
            <div className="relative rounded-3xl card-dark metal-rim p-5 sm:p-7 overflow-hidden min-h-[420px] flex flex-col justify-between">
              <div
                className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full blur-[95px] opacity-25 transition-colors duration-700"
                style={{ backgroundColor: chapter.color }}
                aria-hidden="true"
              />

              {/* Top telemetry bar */}
              <div className="relative z-10 flex items-center justify-between gap-3 pb-4 border-b border-white/[0.07]">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/60">
                  {chapter.statusLabel}
                </span>
                <span
                  className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold"
                  style={{ color: chapter.color }}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: chapter.color, boxShadow: `0 0 12px ${chapter.color}` }}
                  />
                  {chapter.metricValue}
                </span>
              </div>

              {/* Chapter-specific interactive stage body */}
              <div className="relative z-10 flex-1 flex flex-col justify-center py-5">
                <AnimatePresence mode="wait" initial={false}>
                  {/* STAGE 01: Scrambled Chaos + Floating Bottleneck Tags */}
                  {chapter.cubeState === 'scrambled' && (
                    <motion.div
                      key="stage-chaos"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-center"
                    >
                      <div className="grid grid-cols-3 gap-2.5 w-full max-w-[235px] py-3">
                        {GRID_SLOTS.map((slot, i) => {
                          const tile = slot.tileIdx !== null ? s.tiles[slot.tileIdx] : null;
                          const Icon = tile ? TILE_ICONS[tile.key] : null;
                          const color = tile ? tile.color : '#FFFFFF';
                          return (
                            <motion.div
                              key={i}
                              initial={false}
                              animate={
                                reduced
                                  ? {}
                                  : { x: slot.scatter.x, y: slot.scatter.y, rotate: slot.scatter.r }
                              }
                              transition={{ type: 'spring', stiffness: 120, damping: 16 }}
                              className="aspect-square rounded-2xl border flex items-center justify-center overflow-hidden"
                              style={{
                                borderColor: `${color}55`,
                                backgroundColor: `${color}16`,
                              }}
                            >
                              {Icon ? (
                                <Icon size={18} style={{ color }} aria-hidden="true" />
                              ) : (
                                <Image src={LOGO_URL} alt="Rubix Studios" className="h-full w-full object-cover opacity-80" />
                              )}
                            </motion.div>
                          );
                        })}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                        {s.chaosLabels.map((lbl) => (
                          <span
                            key={lbl}
                            className="rounded-lg border border-[#FF0055]/30 bg-[#FF0055]/10 px-2.5 py-1 font-mono-tech text-[10px] text-[#FF85AD]"
                          >
                            ✕ {lbl}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => chooseChapter(1)}
                        className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 font-mono-tech text-[11px] font-semibold text-white/85 hover:bg-white hover:text-[#07070D] transition-colors"
                      >
                        {s.solveBtn}
                      </button>
                    </motion.div>
                  )}

                  {/* STAGE 02: Interactive 3-Founder Showcase */}
                  {chapter.cubeState === 'aligning' && (
                    <motion.div
                      key="stage-founders"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col gap-4"
                    >
                      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                        {FOUNDERS.map((person, idx) => {
                          const active = idx === selectedFounderIdx;
                          return (
                            <button
                              key={person.key}
                              type="button"
                              onClick={() => {
                                setSelectedFounderIdx(idx);
                                trackEvent(`Story: oprichter ${person.realName} bekeken`);
                              }}
                              className={cn(
                                'group flex flex-col items-center rounded-2xl border p-2.5 sm:p-3 transition-all duration-300 text-center',
                                active
                                  ? 'bg-white/[0.07]'
                                  : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                              )}
                              style={
                                active
                                  ? {
                                      borderColor: person.accent,
                                      boxShadow: `0 0 24px ${person.accent}35`,
                                    }
                                  : undefined
                              }
                            >
                              <div className="relative h-16 w-16 sm:h-20 sm:w-20 rounded-xl overflow-hidden ring-1 ring-white/15">
                                <Image
                                  src={person.avatar}
                                  alt={person.realName}
                                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                                />
                              </div>
                              <span className="mt-2 font-display text-xs sm:text-sm font-bold text-white truncate max-w-full">
                                {person.realName}
                              </span>
                              <span
                                className="font-mono-tech text-[10px] font-semibold"
                                style={{ color: person.accent }}
                              >
                                {person.handle}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/40 text-center">
                        {s.founderHint}
                      </p>

                      {activeFounderCopy && (
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeFounder.key}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.22 }}
                            className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4"
                            style={{ borderLeftWidth: 3, borderLeftColor: activeFounder.accent }}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-sm font-bold text-white">
                                {activeFounder.realName}
                              </span>
                              <span
                                className="font-mono-tech text-[10px] uppercase tracking-wider font-bold"
                                style={{ color: activeFounder.accent }}
                              >
                                {activeFounderCopy.role}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs sm:text-sm text-white/75 italic leading-relaxed">
                              {activeFounderCopy.motto}
                            </p>
                          </motion.div>
                        </AnimatePresence>
                      )}
                    </motion.div>
                  )}

                  {/* STAGE 03: Interactive 3×3 Rubix Playground + Real Project Preview */}
                  {chapter.cubeState === 'interactive' && (
                    <motion.div
                      key="stage-interactive"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-center gap-4"
                    >
                      <div className="grid grid-cols-3 gap-2 sm:gap-2.5 w-full max-w-[260px]">
                        {GRID_SLOTS.map((slot, i) => {
                          const tile = slot.tileIdx !== null ? s.tiles[slot.tileIdx] : null;
                          const Icon = tile ? TILE_ICONS[tile.key] : null;
                          const isSelected = tile && slot.tileIdx === selectedTileIdx;
                          const tileColor = tile ? tile.color : '#FFFFFF';

                          return (
                            <motion.button
                              key={i}
                              type="button"
                              onClick={() => {
                                if (slot.tileIdx !== null) {
                                  setSelectedTileIdx(slot.tileIdx);
                                  trackEvent(`Story: discipline ${s.tiles[slot.tileIdx]?.label} bekeken`);
                                } else {
                                  setSelectedTileIdx((prev) => (prev + 1) % s.tiles.length);
                                }
                              }}
                              whileHover={reduced ? undefined : { scale: 1.06 }}
                              whileTap={reduced ? undefined : { scale: 0.95 }}
                              aria-label={tile ? tile.label : 'Rubix Studios'}
                              className="relative aspect-square rounded-2xl border flex flex-col items-center justify-center gap-1 p-1.5 overflow-hidden transition-colors duration-300"
                              style={{
                                borderColor: isSelected
                                  ? tileColor
                                  : tile
                                    ? `${tileColor}55`
                                    : 'rgba(255,255,255,0.35)',
                                backgroundColor: tile
                                  ? `${tileColor}${isSelected ? '32' : '16'}`
                                  : '#07070D',
                                boxShadow: isSelected ? `0 0 22px ${tileColor}45` : undefined,
                              }}
                            >
                              {Icon ? (
                                <>
                                  <Icon size={17} style={{ color: tileColor }} aria-hidden="true" />
                                  <span className="font-mono-tech text-[9px] font-semibold uppercase tracking-wider text-white/85 truncate max-w-full">
                                    {tile.label}
                                  </span>
                                </>
                              ) : (
                                <Image
                                  src={LOGO_URL}
                                  alt="Rubix Studios"
                                  className="h-full w-full object-cover rounded-xl"
                                />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>

                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/40 text-center">
                        {s.interactiveHint}
                      </p>

                      {/* Live matching real Rubix Studios project card */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={selectedTile.key}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.22 }}
                          className="w-full rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3 flex items-center gap-3.5"
                          style={{ borderLeftWidth: 3, borderLeftColor: selectedTile.color }}
                        >
                          {matchedProject?.images?.[0] ? (
                            <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#0A0A12]">
                              <Image
                                src={matchedProject.images[0].src}
                                alt={pick(matchedProject.title, lang)}
                                className="h-full w-full object-cover object-top"
                              />
                            </div>
                          ) : (
                            <span
                              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                              style={{ backgroundColor: `${selectedTile.color}22`, color: selectedTile.color }}
                            >
                              <SelectedTileIcon size={18} aria-hidden="true" />
                            </span>
                          )}

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span
                                className="font-mono-tech text-[10px] uppercase tracking-[0.14em] font-bold"
                                style={{ color: selectedTile.color }}
                              >
                                {selectedTile.label}
                              </span>
                              {matchedProject && (
                                <span className="font-mono-tech text-[9px] uppercase tracking-wider text-white/45">
                                  · {s.liveProjectBadge}: {pick(matchedProject.title, lang)}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs text-white/75 leading-relaxed line-clamp-2">
                              {selectedTile.note}
                            </p>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </motion.div>
                  )}

                  {/* STAGE 04: Solved Glowing Lockup + Live Speed Comparison */}
                  {chapter.cubeState === 'solved' && (
                    <motion.div
                      key="stage-solved"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-center gap-6"
                    >
                      {/* Solved 3×3 glowing emblem */}
                      <div className="relative">
                        <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#00C2A8]/20 blur-2xl" aria-hidden="true" />
                        <div className="relative grid grid-cols-3 gap-2 p-2.5 rounded-2xl border border-[#00C2A8]/50 bg-[#0A1314]/90 shadow-2xl">
                          {GRID_SLOTS.map((slot, i) => {
                            const tile = slot.tileIdx !== null ? s.tiles[slot.tileIdx] : null;
                            const Icon = tile ? TILE_ICONS[tile.key] : null;
                            return (
                              <motion.div
                                key={i}
                                initial={{ scale: 0.85, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: reduced ? 0 : i * 0.04, duration: 0.25 }}
                                className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl border border-[#00C2A8]/45 bg-[#00C2A8]/15 flex items-center justify-center overflow-hidden"
                              >
                                {Icon ? (
                                  <Icon size={18} className="text-[#00C2A8]" aria-hidden="true" />
                                ) : (
                                  <Image src={LOGO_URL} alt="Rubix Studios" className="h-full w-full object-cover" />
                                )}
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Speed comparison bars */}
                      <div className="w-full space-y-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                        <div>
                          <div className="flex items-center justify-between font-mono-tech text-[11px] mb-1.5">
                            <span className="text-white/50">{s.compareOldLabel}</span>
                            <span className="text-white/50">{s.compareOldValue}</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-white/[0.07] overflow-hidden">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 0.7, ease: 'easeOut' }}
                              style={{ transformOrigin: 'left center' }}
                              className="h-full w-full rounded-full bg-white/25"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between font-mono-tech text-[11px] mb-1.5">
                            <span className="font-bold text-[#00C2A8]">{s.compareNewLabel}</span>
                            <span className="font-bold text-white">{s.compareNewValue}</span>
                          </div>
                          <div className="h-2.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }}
                              style={{
                                transformOrigin: 'left center',
                                background: 'linear-gradient(90deg, #00C2A8, #1E90FF)',
                              }}
                              className="h-full w-[26%] rounded-full shadow-[0_0_14px_rgba(0,194,168,0.6)]"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
