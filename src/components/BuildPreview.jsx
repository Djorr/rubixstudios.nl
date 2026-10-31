import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Lock, PhoneCall, Check } from 'lucide-react';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';

/** Seconds after mount at which each stage of the build appears. */
const STAGE_AT = [0.4, 1.7, 2.9, 4.1, 5.6];
const STAGE_COLORS = ['#FF0055', '#FFB400', '#1E90FF', '#00C2A8', '#32CD32'];
const LOOP_MS = 13000;

/** A grey placeholder bar or block inside the mock website. */
function Block({ className, delay, reduce, style }) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: reduce ? 0 : delay, duration: 0.35, ease: 'easeOut' }}
      className={cn('rounded-md bg-white/10', className)}
      style={style}
    />
  );
}

/**
 * The hero visual: a browser window in which a website is built in fourteen
 * days, from the intro call to going live, with a timeline underneath.
 * It replays every few seconds unless the visitor prefers reduced motion.
 */
export default function BuildPreview() {
  const t = useT();
  const p = t.hero.preview;
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setRun((r) => r + 1), LOOP_MS);
    return () => clearInterval(id);
  }, [reduce]);

  const at = (i) => (reduce ? 0 : STAGE_AT[i]);
  const [call, plan, design, build, live] = STAGE_AT.map((_, i) => at(i));

  return (
    <div key={run} className="relative">
      {/* Browser window */}
      <div className="relative rounded-2xl border border-white/10 bg-[#0C0C16]/90 shadow-2xl shadow-black/60 overflow-hidden">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
          <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
          <span className="h-3 w-3 rounded-full bg-[#28C840]" />
          <div className="ml-3 flex-1 flex items-center gap-2 rounded-md bg-white/5 px-3 py-1 font-mono-tech text-xs text-white/50 min-w-0">
            <motion.span
              initial={reduce ? false : { color: 'rgba(255,255,255,0.3)' }}
              animate={{ color: '#32CD32' }}
              transition={{ delay: live, duration: 0.3 }}
              className="inline-flex"
            >
              <Lock size={11} />
            </motion.span>
            <span className="truncate">{p.url}</span>
          </div>
        </div>

        <div className="relative p-4 sm:p-5 min-h-[16rem]">
          {/* Stage 0: the call */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.9 }}
            animate={reduce ? { opacity: 0 } : { opacity: [0, 1, 1, 0], scale: [0.9, 1, 1, 0.95] }}
            transition={reduce ? { duration: 0 } : { delay: call, duration: design - call, times: [0, 0.15, 0.8, 1] }}
            className="absolute inset-0 z-10 flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="inline-flex items-center gap-3 rounded-2xl border border-[#FF0055]/40 bg-[#0C0C16] px-5 py-4 shadow-xl">
              <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF0055] text-white">
                <span className="absolute inset-0 rounded-xl bg-[#FF0055] animate-ping opacity-40" />
                <PhoneCall size={20} className="relative" />
              </span>
              <span>
                <span className="block font-display font-bold text-white">{p.stages[0]}</span>
                <span className="block font-mono-tech text-[11px] text-white/50">{p.days[0]} · {p.callNote}</span>
              </span>
            </div>
          </motion.div>

          {/* Stage 1: wireframe outline */}
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: reduce ? 0 : [0, 1, 1, 0] }}
            transition={reduce ? { duration: 0 } : { delay: plan, duration: build - plan, times: [0, 0.2, 0.7, 1] }}
            className="absolute inset-4 sm:inset-5 rounded-xl border-2 border-dashed border-[#FFB400]/50"
            aria-hidden="true"
          />

          {/* Stages 2 and 3: the site itself */}
          <div className="relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Block delay={design} reduce={reduce} className="h-5 w-5 rounded-lg" style={{ background: '#FF0055' }} />
                <Block delay={design + 0.05} reduce={reduce} className="h-2 w-14 bg-white/40" />
              </div>
              <div className="flex items-center gap-2">
                <Block delay={design + 0.1} reduce={reduce} className="h-2 w-8" />
                <Block delay={design + 0.15} reduce={reduce} className="h-2 w-8" />
                <Block delay={design + 0.2} reduce={reduce} className="hidden sm:block h-2 w-8" />
                <Block delay={design + 0.3} reduce={reduce} className="h-5 w-14 rounded-md" style={{ background: '#FF0055' }} />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-[1.2fr_1fr] gap-4 items-center">
              <div>
                <Block delay={design + 0.4} reduce={reduce} className="h-3.5 w-11/12 bg-white/60" />
                <Block delay={design + 0.5} reduce={reduce} className="mt-2 h-3.5 w-3/4 bg-white/60" />
                <Block delay={design + 0.6} reduce={reduce} className="mt-3 h-2 w-full" />
                <Block delay={design + 0.65} reduce={reduce} className="mt-1.5 h-2 w-5/6" />
                <div className="mt-3 flex gap-2">
                  <Block delay={design + 0.8} reduce={reduce} className="h-6 w-20 rounded-md" style={{ background: '#FF0055' }} />
                  <Block delay={design + 0.85} reduce={reduce} className="h-6 w-16 rounded-md border border-white/20 bg-transparent" />
                </div>
              </div>
              <Block
                delay={design + 0.7}
                reduce={reduce}
                className="aspect-[4/3] w-full rounded-xl"
                style={{ background: 'linear-gradient(135deg, rgba(255,0,85,0.55), rgba(30,144,255,0.45) 60%, rgba(0,194,168,0.5))' }}
              />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduce ? 0 : build + i * 0.15, duration: 0.35 }}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5"
                >
                  <div className="h-4 w-4 rounded-md" style={{ background: STAGE_COLORS[(i + 2) % STAGE_COLORS.length] }} />
                  <div className="mt-2 h-2 w-4/5 rounded bg-white/30" />
                  <div className="mt-1 h-1.5 w-full rounded bg-white/10" />
                </motion.div>
              ))}
            </div>

            <Block delay={build + 0.5} reduce={reduce} className="mt-4 h-2 w-1/3 bg-white/10" />
          </div>

          {/* Stage 4: live badge */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: live, duration: 0.4, type: 'spring', bounce: 0.4 }}
            className="absolute right-4 top-4 sm:right-5 sm:top-5 inline-flex items-center gap-1.5 rounded-full bg-[#32CD32] px-3 py-1 font-mono-tech text-[11px] font-bold text-[#07070D] shadow-lg shadow-[#32CD32]/30"
          >
            <Check size={12} /> {p.live}
          </motion.div>
        </div>
      </div>

      {/* Phone: the same site on mobile */}
      <motion.div
        initial={reduce ? false : { opacity: 0, x: 24, y: 16 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: live + 0.2, duration: 0.5, ease: 'easeOut' }}
        className="absolute -right-2 sm:-right-5 -bottom-6 w-[4.5rem] sm:w-20 rounded-[1.1rem] border-2 border-white/15 bg-[#0C0C16] p-1.5 shadow-2xl shadow-black/70"
        aria-label={p.mobile}
      >
        <div className="rounded-[0.7rem] bg-[#111120] p-1.5 aspect-[9/17]">
          <div className="flex items-center justify-between">
            <div className="h-2 w-2 rounded-sm bg-[#FF0055]" />
            <div className="h-1 w-3 rounded bg-white/30" />
          </div>
          <div className="mt-2 h-1.5 w-full rounded bg-white/60" />
          <div className="mt-1 h-1.5 w-2/3 rounded bg-white/60" />
          <div className="mt-1.5 h-1 w-full rounded bg-white/15" />
          <div className="mt-1.5 h-3 w-10 rounded bg-[#FF0055]" />
          <div className="mt-2 h-8 w-full rounded-md" style={{ background: 'linear-gradient(135deg, rgba(255,0,85,0.55), rgba(30,144,255,0.45))' }} />
          <div className="mt-1.5 grid grid-cols-2 gap-1">
            <div className="h-4 rounded bg-white/10" />
            <div className="h-4 rounded bg-white/10" />
          </div>
        </div>
      </motion.div>

      {/* Timeline: day 0 to day 14 */}
      <div className="mt-10 sm:mt-12 pr-16 sm:pr-24">
        <div className="relative h-1.5 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: reduce ? 0 : STAGE_AT[0], duration: reduce ? 0 : STAGE_AT[4] - STAGE_AT[0], ease: 'linear' }}
            className="absolute inset-y-0 left-0 w-full origin-left rounded-full"
            style={{ background: 'linear-gradient(90deg, #FF0055, #FFB400, #1E90FF, #00C2A8, #32CD32)' }}
          />
        </div>
        <ol className="mt-3 grid grid-cols-5 gap-1">
          {p.stages.map((label, i) => (
            <motion.li
              key={label}
              initial={reduce ? false : { opacity: 0.35 }}
              animate={{ opacity: 1 }}
              transition={{ delay: at(i), duration: 0.3 }}
              className={cn('min-w-0', i === 4 ? 'text-right' : i === 0 ? 'text-left' : 'text-center')}
            >
              <span className="block font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: STAGE_COLORS[i] }}>
                {p.days[i]}
              </span>
              <span className="block font-display font-bold text-[10px] sm:text-xs text-white">{label}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
