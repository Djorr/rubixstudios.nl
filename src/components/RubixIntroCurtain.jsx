import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, SkipForward } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { useT } from '@/lib/i18n';
import { trackIntro } from '@/lib/journey';
import { FOUNDERS, LOGO_URL } from '@/lib/site';

export const INTRO_STORAGE_KEY = 'rubix_intro_seen_v1';
export const INTRO_REPLAY_EVENT = 'rubix:replay-intro';

const ORBIT_TILES = [
  { color: '#FF0055', angle: 0 },
  { color: '#1E90FF', angle: 60 },
  { color: '#FFD600', angle: 120 },
  { color: '#00C2A8', angle: 180 },
  { color: '#A855F7', angle: 240 },
  { color: '#FF8A00', angle: 300 },
];

const DISCIPLINE_COLORS = ['#FF0055', '#1E90FF', '#FFD600', '#FF8A00', '#A855F7', '#00C2A8'];
const BEAT_DURATIONS = [5500, 6000, 5500];
const BEAT_DURATIONS_REDUCED = [2600, 2600, 2600];

function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
  } catch {
    // Ignore private-mode storage errors
  }
}

/**
 * Full-screen bespoke 3-beat Rubix Studios premiere shown once per session:
 * - Beat 0: Exploded 3×3 Rubix tiles snap around the real Rubix logo + 6 disciplines.
 * - Beat 1: Meet the 3 founders (La-Shawn, Thomas & Jaimy) with real portraits & studio stats.
 * - Beat 2: Unified Rubix emblem with chromatic orbit ring & "Niets is onmogelijk." CTA.
 * - Exit: 3-column staggered Rubik's slice curtain lifts upward.
 */
export default function RubixIntroCurtain() {
  const t = useT();
  const copy = t.intro;
  const reduced = useReducedMotion();

  // Start closed during SSR so pre-rendered HTML contains the real page,
  // then open immediately on client mount if not yet seen this session.
  const [open, setOpen] = useState(false);
  const [beat, setBeat] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!hasSeenIntro()) {
      setOpen(true);
    }
  }, []);

  const finish = useCallback((reason = 'completed') => {
    markIntroSeen();
    trackIntro(reason);
    setExiting(true);
    window.setTimeout(() => {
      setOpen(false);
      setExiting(false);
      setBeat(0);
    }, reduced ? 280 : 980);
  }, [reduced]);

  const advance = useCallback(() => {
    if (exiting) return;
    if (beat < copy.beats.length - 1) {
      setBeat((b) => b + 1);
    } else {
      finish();
    }
  }, [beat, copy.beats.length, exiting, finish]);

  // Listen for replay requests from anywhere on the page
  useEffect(() => {
    const onReplay = () => {
      trackIntro('replayed');
      setExiting(false);
      setBeat(0);
      setOpen(true);
    };
    window.addEventListener(INTRO_REPLAY_EVENT, onReplay);
    return () => window.removeEventListener(INTRO_REPLAY_EVENT, onReplay);
  }, []);

  // Lock page scroll only while intro is active, and always clean up reliably
  useEffect(() => {
    if (!open) {
      document.body.style.overflow = '';
      return undefined;
    }
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Auto-advance per beat so each stage has generous breathing room
  useEffect(() => {
    if (!open || exiting) return undefined;
    const durations = reduced ? BEAT_DURATIONS_REDUCED : BEAT_DURATIONS;
    const ms = durations[beat] ?? 2900;
    const timer = window.setTimeout(() => {
      if (beat < copy.beats.length - 1) {
        setBeat((b) => b + 1);
      } else {
        finish();
      }
    }, ms);
    return () => window.clearTimeout(timer);
  }, [open, exiting, beat, reduced, copy.beats.length, finish]);

  // Keyboard controls: Escape skips, Space / ArrowRight advances
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        finish('skipped');
      } else if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, finish, advance]);

  if (!open) return null;

  const activeBeat = copy.beats[beat] || copy.beats[0];
  const durations = reduced ? BEAT_DURATIONS_REDUCED : BEAT_DURATIONS;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.eyebrow}
      onClick={advance}
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden select-none cursor-pointer"
    >
      {/* 3-slice kinetic Rubik's curtain backdrop */}
      <div className="pointer-events-none absolute inset-0 grid grid-cols-3">
        {[0, 1, 2].map((col) => (
          <motion.div
            key={col}
            initial={{ y: 0 }}
            animate={{ y: exiting ? '-102%' : 0 }}
            transition={{
              duration: reduced ? 0.25 : 0.86,
              delay: exiting && !reduced ? col * 0.1 : 0,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="relative h-full w-full bg-[#07070D] border-r border-white/[0.045] last:border-r-0"
          />
        ))}
      </div>

      {/* Perspective 3D studio floor grid + ambient atmospheric wash */}
      <motion.div
        animate={{ opacity: exiting ? 0 : 0.75 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55vh] perspective-grid"
        aria-hidden="true"
      />
      <motion.div
        animate={{ opacity: exiting ? 0 : 0.65 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none absolute inset-0 grid-bg-dark"
        aria-hidden="true"
      />
      <motion.div
        animate={{
          opacity: exiting ? 0 : beat === 2 ? 0.5 : 0.34,
          scale: beat === 2 ? 1.16 : beat === 1 ? 1.04 : 0.94,
        }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] w-[360px] sm:h-[520px] sm:w-[520px] rounded-full blur-[120px]"
        style={{
          background:
            beat === 0
              ? 'radial-gradient(circle, rgba(30,144,255,0.42) 0%, rgba(255,0,85,0.22) 52%, transparent 72%)'
              : beat === 1
                ? 'radial-gradient(circle, rgba(255,0,85,0.38) 0%, rgba(255,214,0,0.24) 52%, transparent 72%)'
                : 'radial-gradient(circle, rgba(0,194,168,0.42) 0%, rgba(30,144,255,0.3) 50%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Top HUD bar */}
      <motion.div
        animate={{ opacity: exiting ? 0 : 1, y: exiting ? -16 : 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 flex items-center justify-between px-5 sm:px-8 pt-5 sm:pt-7"
      >
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/15 bg-[#0D0E17]">
            <Image
              src={LOGO_URL}
              alt="Rubix Studios"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-white/60">
            {copy.eyebrow}
          </span>
        </div>

        <button
          type="button"
          onClick={() => finish('skipped')}
          className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:bg-white hover:text-[#07070D] transition-colors"
        >
          <span>{copy.skip}</span>
          <SkipForward size={13} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </motion.div>

      {/* Center dynamic visual + story beat */}
      <motion.div
        animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 0.95 : 1 }}
        transition={{ duration: 0.35 }}
        className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-5 sm:px-6 text-center"
      >
        {/* Visual centerpiece that morphs across the 3 beats */}
        <div className="relative flex min-h-[168px] sm:min-h-[196px] w-full items-center justify-center">
          <AnimatePresence mode="wait">
            {/* BEAT 0: Centered Rubix logo inside a circular studio disc with 6 Rubix tiles orbiting smoothly around it */}
            {beat === 0 && (
              <motion.div
                key="visual-cube"
                initial={{ opacity: 0, scale: 0.86 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-44 w-44 sm:h-52 sm:w-52 items-center justify-center rounded-full border border-white/12 bg-[radial-gradient(circle,rgba(19,21,34,0.95)_0%,rgba(7,7,13,0.98)_72%)] shadow-[0_0_70px_-10px_rgba(30,144,255,0.45)]"
              >
                {/* Soft inner circular rings */}
                <div className="pointer-events-none absolute inset-3 rounded-full border border-dashed border-white/[0.12]" aria-hidden="true" />
                <div className="pointer-events-none absolute inset-9 rounded-full border border-white/[0.08]" aria-hidden="true" />

                {/* Orbiting 6 Rubix-colored tiles rotating smoothly around the centered logo */}
                <motion.div
                  animate={reduced ? undefined : { rotate: 360 }}
                  transition={reduced ? undefined : { duration: 14, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute inset-0"
                  aria-hidden="true"
                >
                  {ORBIT_TILES.map((tile, idx) => (
                    <div
                      key={tile.color}
                      className="absolute inset-0 flex items-start justify-center"
                      style={{ transform: `rotate(${tile.angle}deg)` }}
                    >
                      <motion.span
                        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.4, y: -18 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ delay: reduced ? 0 : 0.12 + idx * 0.08, type: 'spring', stiffness: 150, damping: 16 }}
                        className="mt-1.5 sm:mt-2 h-5 w-5 sm:h-6 sm:w-6 rounded-lg border"
                        style={{
                          backgroundColor: `${tile.color}38`,
                          borderColor: `${tile.color}CC`,
                          boxShadow: `0 0 18px ${tile.color}66, inset 0 1px 0 rgba(255,255,255,0.35)`,
                        }}
                      />
                    </div>
                  ))}
                </motion.div>

                {/* Rubix Studios logo fixed & cleanly clipped inside circular frame */}
                <motion.div
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 h-24 w-24 sm:h-28 sm:w-28 rounded-full flex items-center justify-center shadow-2xl"
                >
                  <div className="pointer-events-none absolute inset-0 rounded-full orbit-ring" aria-hidden="true" />
                  <div className="relative z-10 h-[calc(100%-6px)] w-[calc(100%-6px)] rounded-full bg-[#07070D] p-1.5 flex items-center justify-center">
                    <div className="h-full w-full overflow-hidden rounded-full ring-1 ring-white/15 bg-[#12131C]">
                      <Image
                        src={LOGO_URL}
                        alt="Rubix Studios"
                        className="h-full w-full object-cover scale-110"
                      />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* BEAT 1: Real 3 Founders Showcase + Studio Proof */}
            {beat === 1 && (
              <motion.div
                key="visual-founders"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-5 w-full"
              >
                <div className="flex items-center justify-center gap-3 sm:gap-5">
                  {FOUNDERS.map((person, idx) => (
                    <motion.div
                      key={person.key}
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: reduced ? 0 : 0.1 + idx * 0.14, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col items-center"
                    >
                      <div
                        className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-full p-[2.5px] shadow-2xl"
                        style={{
                          background: `linear-gradient(135deg, ${person.accent}, rgba(255,255,255,0.18))`,
                          boxShadow: `0 12px 32px -10px ${person.accent}70`,
                        }}
                      >
                        <Image
                          src={person.avatar}
                          alt={person.realName}
                          className="h-full w-full rounded-full object-cover object-top bg-[#0D0E17]"
                        />
                      </div>
                      <span className="mt-2.5 font-display text-xs sm:text-sm font-bold text-white">
                        {person.realName}
                      </span>
                      <span
                        className="font-mono-tech text-[10px] font-semibold"
                        style={{ color: person.accent }}
                      >
                        {person.handle}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Live studio proof stats */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                  {copy.stats.map((st, i) => (
                    <motion.div
                      key={st.label}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: reduced ? 0 : 0.48 + i * 0.1, duration: 0.35 }}
                      className="inline-flex items-baseline gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5"
                    >
                      <span className="font-display text-sm sm:text-base font-extrabold text-white">{st.value}</span>
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-white/55">{st.label}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* BEAT 2: Grand Rubix Studios Emblem (stationary circular logo, spinning chromatic ring around it) */}
            {beat === 2 && (
              <motion.div
                key="visual-emblem"
                initial={{ opacity: 0, scale: 0.82 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.06 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-center justify-center"
              >
                <div className="relative h-32 w-32 sm:h-36 sm:w-36 rounded-full flex items-center justify-center shadow-2xl">
                  <div className="pointer-events-none absolute inset-0 rounded-full orbit-ring" aria-hidden="true" />
                  <div className="relative z-10 h-[calc(100%-6px)] w-[calc(100%-6px)] rounded-full bg-[#07070D] p-2 flex items-center justify-center">
                    <div className="h-full w-full overflow-hidden rounded-full ring-1 ring-white/15 bg-[#12131C]">
                      <Image
                        src={LOGO_URL}
                        alt="Rubix Studios"
                        className="h-full w-full object-cover scale-110"
                      />
                    </div>
                  </div>
                </div>
                <div className="pointer-events-none absolute -inset-5 rounded-full border border-white/10" aria-hidden="true" />
                <div className="pointer-events-none absolute -inset-10 rounded-full border border-dashed border-white/[0.08]" aria-hidden="true" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Choreographed Typography */}
        <div className="mt-7 sm:mt-9 min-h-[152px] sm:min-h-[168px] flex flex-col items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={beat}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#FF4D8D]">
                {activeBeat.tag}
              </span>

              <h1 className="mt-3 font-display font-bold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.05]">
                {beat === 2 ? (
                  <span className="text-gradient-rubix">{activeBeat.headline}</span>
                ) : (
                  activeBeat.headline
                )}
              </h1>

              <p className="mt-3.5 max-w-xl text-sm sm:text-base text-white/65 leading-relaxed">
                {activeBeat.sub}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Beat-specific bottom accent */}
          {beat === 0 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {copy.disciplines.map((name, i) => (
                <motion.span
                  key={name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduced ? 0 : 0.6 + i * 0.12, duration: 0.38 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-white/80"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: DISCIPLINE_COLORS[i] }}
                    aria-hidden="true"
                  />
                  {name}
                </motion.span>
              ))}
            </div>
          )}

          {beat === 2 && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.35 }}
              onClick={(e) => {
                e.stopPropagation();
                finish();
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF0055] px-6 py-3 font-mono-tech text-xs font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
            >
              <span>{copy.enter}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Bottom 3-segment interactive progress bar + hint */}
      <motion.div
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 px-5 sm:px-8 pb-5 sm:pb-7 flex flex-col items-center gap-2.5"
      >
        <div className="grid grid-cols-3 gap-2 w-full max-w-md">
          {copy.beats.map((b, idx) => (
            <button
              key={b.tag}
              type="button"
              onClick={() => setBeat(idx)}
              aria-label={b.tag}
              className="h-1.5 w-full overflow-hidden rounded-full bg-white/12 cursor-pointer"
            >
              {idx < beat && (
                <div
                  className="h-full w-full"
                  style={{
                    background: 'linear-gradient(90deg, #FF0055, #1E90FF, #00C2A8)',
                  }}
                />
              )}
              {idx === beat && (
                <motion.div
                  key={`bar-${beat}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: durations[idx] / 1000, ease: 'linear' }}
                  style={{
                    transformOrigin: 'left center',
                    background: 'linear-gradient(90deg, #FF0055, #FFD600, #00C2A8)',
                  }}
                  className="h-full w-full"
                />
              )}
            </button>
          ))}
        </div>
        <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/55">
          {copy.nextHint}
        </span>
      </motion.div>
    </div>
  );
}
