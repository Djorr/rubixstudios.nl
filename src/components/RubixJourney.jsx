import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useT } from '@/lib/i18n';

// Five smooth Bezier paths converging from each stage row on the left (y = 32, 96, 160, 224, 288)
// into a single clean focal point on the right (x = 260, y = 160).
const CURVES = [
  'M 0 32 C 125 32, 135 160, 260 160',
  'M 0 96 C 125 96, 135 160, 260 160',
  'M 0 160 C 120 160, 140 160, 260 160',
  'M 0 224 C 125 224, 135 160, 260 160',
  'M 0 288 C 125 288, 135 160, 260 160',
];

/**
 * Scroll-scrubbed 5-stage Rubix Studios journey with live SVG Bezier path drawing.
 * On desktop, scrolling smoothly steps through all 5 stages while drawing the active
 * Bezier connection curve into the right-hand detail view. Clicking any stage also works.
 */
export default function RubixJourney() {
  const t = useT();
  const j = t.journey;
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
    const next = Math.min(j.stages.length - 1, Math.max(0, Math.floor(v * j.stages.length)));
    setActiveIdx((prev) => (prev === next ? prev : next));
  });

  useEffect(() => () => window.clearTimeout(lockTimerRef.current), []);

  const selectStage = (idx) => {
    setActiveIdx(idx);
    setManualLock(true);
    window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => setManualLock(false), 1200);
  };

  const active = j.stages[activeIdx];

  return (
    <section
      ref={trackRef}
      id="journey"
      className="relative lg:h-[260vh] border-t border-dashed border-white/[0.08]"
    >
      <div className="lg:sticky lg:top-0 lg:min-h-screen flex items-center py-24 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Editorial two-tone heading */}
          <div className="max-w-4xl">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">
              {j.eyebrow}
            </span>
            <h2 className="mt-4 font-display font-semibold text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.08] tracking-tight">
              <span className="text-white">{j.titleDark} </span>
              <span className="text-white/40">{j.titleMuted}</span>
            </h2>
            <p className="mt-5 text-base text-white/55">{j.lead}</p>
          </div>

          {/* Interactive 3-column Bezier stage board */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-[0.95fr_0.9fr_1.35fr] items-center gap-8 lg:gap-0">
            {/* Left: 5 stages */}
            <div className="flex flex-col" role="tablist" aria-label={j.eyebrow}>
              {j.stages.map((stage, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={stage.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectStage(idx)}
                    className="group flex items-center gap-4 h-16 text-left transition-colors focus-visible:outline-none"
                  >
                    <span
                      className="font-mono-tech text-xs transition-colors duration-300 w-6"
                      style={{ color: isActive ? stage.color : 'rgba(255,255,255,0.28)' }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className="font-display text-2xl sm:text-3xl font-semibold tracking-tight transition-all duration-300"
                      style={{
                        color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.26)',
                        transform: isActive ? 'translateX(4px)' : 'translateX(0px)',
                      }}
                    >
                      {stage.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Center: Dynamic SVG Bezier curve canvas (desktop) */}
            <div className="hidden lg:block px-2" aria-hidden="true">
              <svg viewBox="0 0 268 320" className="w-full h-[320px] overflow-visible" fill="none">
                {CURVES.map((d, idx) => (
                  <path
                    key={`base-${idx}`}
                    d={d}
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1.25"
                    strokeDasharray="3 5"
                  />
                ))}

                <motion.path
                  key={`active-${active.key}`}
                  d={CURVES[activeIdx]}
                  stroke={active.color}
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={reduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: reduced ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Left active origin dot */}
                <circle cx="0" cy={32 + activeIdx * 64} r="3.5" fill={active.color} />

                {/* Right convergence focal node */}
                <circle cx="260" cy="160" r="8" fill={active.color} opacity="0.18" />
                <circle cx="260" cy="160" r="3.5" fill={active.color} />
              </svg>
            </div>

            {/* Right: Cross-fading editorial narrative card */}
            <div className="lg:pl-8 min-h-[240px] flex items-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.key}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: reduced ? 0 : 0.28, ease: 'easeOut' }}
                  className="w-full rounded-3xl card-dark p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-white/60">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: active.color }}
                      />
                      0{activeIdx + 1} · {active.label}
                    </span>
                    <span className="font-mono-tech text-[11px] text-white/40">
                      {active.metric}
                    </span>
                  </div>

                  <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed">
                    {active.body}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {active.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-tech text-[11px] text-white/70"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Quiet progress indicator + footnote */}
          <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-dashed border-white/[0.08] pt-6">
            <p className="text-sm text-white/50">{j.footnote}</p>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {j.stages.map((s, idx) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => selectStage(idx)}
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: idx === activeIdx ? 28 : 8,
                    backgroundColor: idx === activeIdx ? s.color : 'rgba(255,255,255,0.16)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
