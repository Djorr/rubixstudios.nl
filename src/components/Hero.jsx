import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUp, ArrowRight, Bot, Check, Clapperboard, Globe, Loader2, Megaphone, Palette, RotateCcw, Sparkles, Zap } from 'lucide-react';
import Cube3D from '@/components/three/Cube3D';
import { IDEA_MAX, IDEA_MIN, analyzeIdea, isCached } from '@/lib/analyzer';
import { EXPERTISES } from '@/lib/cube';
import { useI18n } from '@/lib/i18n';
import { IDEA_EVENT, IDEA_STORAGE_KEY, SERVICE_FOR_EXPERTISE } from '@/lib/site';
import { cn } from '@/lib/utils';

const ICONS = { branding: Palette, web: Globe, software: Zap, marketing: Megaphone, content: Clapperboard, ai: Bot };
const COLORS = Object.fromEntries(EXPERTISES.map((e) => [e.key, e.color]));
const PANEL = 'mt-5 rounded-3xl border border-white/10 bg-[#0C0C16]/95 p-5 sm:p-6 shadow-2xl shadow-black/60';
const LABEL = 'font-mono-tech text-[11px] uppercase tracking-[0.16em]';
const BTN_PRIMARY =
  'group inline-flex items-center gap-2 rounded-full bg-[#FF0055] px-5 py-3 font-mono-tech text-xs font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink';
const BTN_GHOST =
  'inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 font-mono-tech text-xs font-bold text-white/75 hover:text-white transition-colors';
const FADE = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: { duration: 0.3 } };
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Cycles through `words`, one every few seconds. Stands still for reduced motion. */
function useRotating(words, ms = 2600) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return undefined;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), ms);
    return () => clearInterval(id);
  }, [reduced, words.length, ms]);
  return words[i % words.length];
}

/** Types the examples out one by one, like someone thinking out loud. */
function useTypewriter(examples, active) {
  const reduced = useReducedMotion();
  const [text, setText] = useState(examples[0]);

  useEffect(() => {
    if (reduced || !active) {
      setText(examples[0]);
      return undefined;
    }
    let index = 0;
    let pos = 0;
    let deleting = false;
    let timer;
    const tick = () => {
      const full = examples[index];
      if (!deleting) {
        pos += 1;
        setText(full.slice(0, pos));
        if (pos >= full.length) {
          deleting = true;
          timer = setTimeout(tick, 1900);
          return;
        }
        timer = setTimeout(tick, 38);
      } else {
        pos -= 2;
        if (pos <= 0) {
          pos = 0;
          deleting = false;
          index = (index + 1) % examples.length;
          setText('');
          timer = setTimeout(tick, 350);
          return;
        }
        setText(full.slice(0, pos));
        timer = setTimeout(tick, 14);
      }
    };
    setText('');
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [examples, active, reduced]);

  return text;
}

function PanelLabel({ children }) {
  return (
    <p className={cn(LABEL, 'flex items-center gap-2 text-white/60')}>
      <Sparkles size={13} aria-hidden="true" className="text-[#FF0055]" /> {children}
    </p>
  );
}

export default function Hero() {
  const { t, lang } = useI18n();
  const h = t.hero;
  const a = h.analysis;
  const [kind, setKind] = useState('business');
  const [idea, setIdea] = useState('');
  // idle | loading | result | offtopic | error | limit
  const [phase, setPhase] = useState('idle');
  const [result, setResult] = useState(null);
  const [step, setStep] = useState(0);
  const [tooShort, setTooShort] = useState(false);
  const fieldRef = useRef(null);
  const panelRef = useRef(null);
  const sectionRef = useRef(null);
  const runRef = useRef(0);
  // What was last sent to the AI: { text, kind, lang }.
  const lastRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 65]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, reduced ? 1 : 0.35]);
  const cubeY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -45]);
  const word = useRotating(h.rotating);
  const placeholder = useTypewriter(h.prompt.examples[kind], idea === '');
  const loading = phase === 'loading';

  // Walk through the loading steps while the AI is thinking.
  useEffect(() => {
    if (phase !== 'loading') return undefined;
    setStep(0);
    const timers = [setTimeout(() => setStep(1), 650), setTimeout(() => setStep(2), 1300)];
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  // Bring the panel into view once its content is there (after the previous one has faded out).
  useEffect(() => {
    if (phase === 'idle') return undefined;
    const timer = setTimeout(() => {
      const el = panelRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom <= window.innerHeight) return;
      const tall = rect.height > window.innerHeight - 140;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: tall ? 'start' : 'nearest' });
    }, 380);
    return () => clearTimeout(timer);
  }, [phase, reduced]);

  // A late answer must not land after the visitor has moved on.
  useEffect(
    () => () => {
      runRef.current += 1;
    },
    []
  );

  const submit = async (e) => {
    e?.preventDefault();
    if (loading) return;
    const text = idea.trim();
    if (text.length < IDEA_MIN) {
      setTooShort(true);
      fieldRef.current?.focus();
      return;
    }
    setTooShort(false);
    analyse({ text, kind, lang });
  };

  const analyse = async (input) => {
    runRef.current += 1;
    const run = runRef.current;
    lastRef.current = input;
    setResult(null);
    setPhase('loading');
    try {
      // The short wait keeps the steps readable when the answer is instant.
      const [data] = await Promise.all([analyzeIdea(input), wait(isCached(input) ? 500 : 1900)]);
      if (run !== runRef.current) return;
      setResult(data);
      setPhase(data.onTopic ? 'result' : 'offtopic');
    } catch (err) {
      if (run !== runRef.current) return;
      setPhase(err?.message === 'limit' ? 'limit' : 'error');
    }
  };

  // The visitor switched language: show the analysis in that language too.
  useEffect(() => {
    const last = lastRef.current;
    if (!last || last.lang === lang) return;
    if (phase === 'loading' || phase === 'result' || phase === 'offtopic') analyse({ ...last, lang });
    // Only the language switch should trigger this, so `lang` is the one dependency.
  }, [lang]);

  const reset = (clear) => {
    lastRef.current = null;
    runRef.current += 1;
    if (clear) setIdea('');
    setResult(null);
    setPhase('idle');
    fieldRef.current?.focus();
  };

  // Hand the text, and what the AI suggested, to the contact form and take the visitor there.
  const toContact = () => {
    const text = idea.trim();
    const found = phase === 'result' && result ? result.solutions : [];
    const titles = found.map((s) => s.title).join(', ');
    const detail = {
      message: titles ? `${text}\n\n${a.handoff(titles)}` : text,
      services: [...new Set(found.map((s) => SERVICE_FOR_EXPERTISE[s.expertise]))],
    };
    try {
      window.sessionStorage.setItem(IDEA_STORAGE_KEY, JSON.stringify(detail));
    } catch {
      // No storage (private mode): the event below still delivers it.
    }
    window.dispatchEvent(new CustomEvent(IDEA_EVENT, { detail }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} id="top" className="relative isolate min-h-[92svh] sm:min-h-[96svh] flex items-center overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-24">
      <div className="absolute inset-0 -z-10 grid-bg-dark opacity-70" />
      {/* Calm atmospheric studio sky-mist wash — restrained and serene */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 75% 48% at 50% 0%, rgba(30, 144, 255, 0.14), transparent 70%), radial-gradient(ellipse 55% 40% at 82% 28%, rgba(255, 0, 85, 0.07), transparent 72%)',
        }}
      />

      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="mx-auto w-full max-w-4xl px-4 sm:px-6 text-center"
      >
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
          {/* Sculpted 3D Rubik's cube framed by a quiet architectural hairline circle */}
          <motion.div style={{ y: cubeY }} className="relative mx-auto -mt-4 mb-4 hidden lg:flex h-[184px] w-[184px] items-center justify-center">
            <div className="absolute inset-4 rounded-full border border-dashed border-white/[0.11]" aria-hidden="true" />
            <div
              className="absolute inset-8 rounded-full opacity-35 blur-2xl"
              style={{ background: 'radial-gradient(circle, rgba(30,144,255,0.45), rgba(255,0,85,0.18), transparent 72%)' }}
              aria-hidden="true"
            />
            <Cube3D mode="solve" className="pointer-events-none relative z-10 h-[176px] w-[176px]" />
          </motion.div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3.5 sm:px-4 py-1.5 mb-5 sm:mb-6 backdrop-blur-md">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#32CD32] opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#32CD32]" />
            </span>
            <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/70">{h.badge}</span>
          </div>

          <h1 className="font-display font-bold leading-[1.06] sm:leading-[1.04] tracking-tight text-white text-[1.95rem] sm:text-6xl lg:text-[4.35rem]">
            <span className="block text-white/45">{h.line1}</span>
            <span className="block">
              <span className="text-gradient-rubix">{h.lineGradient}</span> {h.line2}
            </span>
            {/* The full list is there for screen readers; the animation is decoration. */}
            <span className="sr-only">{h.rotating.join(', ')}</span>
            <span className="relative block h-[1.15em] overflow-hidden" aria-hidden="true">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={word}
                  initial={reduced ? { opacity: 0 } : { y: '55%', opacity: 0 }}
                  animate={reduced ? { opacity: 1 } : { y: 0, opacity: 1 }}
                  exit={reduced ? { opacity: 0 } : { y: '-55%', opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-x-0 top-0 whitespace-nowrap"
                >
                  {word}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <p className="mx-auto mt-4 sm:mt-6 max-w-2xl text-sm sm:text-lg text-white/60 leading-relaxed">{h.lead}</p>

          <form onSubmit={submit} className="relative mx-auto mt-7 sm:mt-10 max-w-2xl text-left">
            <div className="relative rounded-2xl sm:rounded-[1.6rem] bg-[#0D0E16]/95 p-3.5 sm:p-5 metal-rim transition-colors duration-300 focus-within:border-white/25">
              <label htmlFor="hero-idea" className="sr-only">{h.prompt.label}</label>
              <textarea
                id="hero-idea"
                ref={fieldRef}
                value={idea}
                onChange={(e) => {
                  setIdea(e.target.value);
                  if (tooShort) setTooShort(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) submit(e);
                }}
                rows={2}
                maxLength={IDEA_MAX}
                placeholder={placeholder}
                aria-describedby="hero-idea-note"
                aria-invalid={tooShort || undefined}
                className="block w-full resize-none bg-transparent px-1 text-base sm:text-lg text-white placeholder-white/35 outline-none focus-visible:outline-none"
              />
              <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
                <div role="group" aria-label={h.prompt.kindLabel} className="grid grid-cols-2 sm:flex gap-2">
                  {['business', 'idea'].map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => {
                        setKind(k);
                        fieldRef.current?.focus();
                      }}
                      aria-pressed={kind === k}
                      className={cn(
                        'rounded-full px-3 sm:px-4 py-2 font-mono-tech text-[11px] sm:text-xs font-semibold transition-colors text-center',
                        kind === k ? 'bg-white text-[#07070D]' : 'border border-white/10 bg-white/[0.03] text-white/60 hover:text-white'
                      )}
                    >
                      {h.prompt.kinds[k]}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="group w-full sm:w-auto sm:ml-auto inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] py-1.5 pl-4 pr-1.5 font-mono-tech text-xs font-semibold text-white hover:bg-white hover:text-[#07070D] transition-all disabled:opacity-70"
                >
                  <Sparkles size={13} aria-hidden="true" />
                  {h.prompt.send}
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FF0055] text-white group-hover:bg-[#07070D] group-hover:text-white transition-colors">
                    {loading ? (
                      <Loader2 size={15} aria-hidden="true" className="animate-spin" />
                    ) : (
                      <ArrowUp size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                    )}
                  </span>
                </button>
              </div>
            </div>
            <p
              id="hero-idea-note"
              role={tooShort ? 'alert' : undefined}
              className={cn('relative mt-3 px-2 text-center text-xs', tooShort ? 'text-[#FF6B9A]' : 'text-white/40')}
            >
              {tooShort ? h.prompt.tooShort : h.prompt.note}
            </p>
          </form>

          {/* What the AI makes of it. */}
          <div ref={panelRef} aria-live="polite" className="mx-auto max-w-2xl scroll-mt-28 text-left">
            <AnimatePresence mode="wait" initial={false}>
              {loading && (
                <motion.div key="loading" {...FADE} className={PANEL}>
                  <PanelLabel>{a.label}</PanelLabel>
                  <ul className="mt-4 space-y-3">
                    {a.steps.map((label, i) => (
                      <li key={label} className={cn('flex items-center gap-3 text-sm transition-colors duration-300', i <= step ? 'text-white' : 'text-white/35')}>
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5">
                          {i < step && <Check size={13} aria-hidden="true" className="text-[#32CD32]" />}
                          {i === step && <Loader2 size={13} aria-hidden="true" className="animate-spin text-[#1E90FF]" />}
                          {i > step && <span className="h-1.5 w-1.5 rounded-full bg-white/25" aria-hidden="true" />}
                        </span>
                        {label}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {phase === 'result' && result && (
                <motion.div key="result" {...FADE} className={PANEL}>
                  <PanelLabel>{a.label}</PanelLabel>

                  <h2 className={cn(LABEL, 'mt-5 text-white/45')}>{a.summaryLabel}</h2>
                  <p className="mt-1.5 text-base sm:text-lg font-semibold leading-snug text-white">{result.summary}</p>

                  <h2 className={cn(LABEL, 'mt-6 text-white/45')}>{a.solutionsLabel}</h2>
                  <ul className="mt-3 space-y-3">
                    {result.solutions.map((s, i) => {
                      const Icon = ICONS[s.expertise];
                      const color = COLORS[s.expertise];
                      return (
                        <motion.li
                          key={`${s.expertise}-${s.title}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.12 + i * 0.12 }}
                          className="flex gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 sm:p-4"
                          style={{ borderLeftColor: color, borderLeftWidth: 3 }}
                        >
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: `${color}22`, color }}>
                            <Icon size={19} aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em]" style={{ color }}>
                              {t.services.items[s.expertise].title}
                            </p>
                            <h3 className="mt-0.5 font-display text-base font-bold text-white">{s.title}</h3>
                            <p className="mt-1 text-sm leading-relaxed text-white/65">{s.description}</p>
                          </div>
                        </motion.li>
                      );
                    })}
                  </ul>

                  {result.firstStep && (
                    <>
                      <h2 className={cn(LABEL, 'mt-6 text-white/45')}>{a.firstStepLabel}</h2>
                      <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-white/80">{result.firstStep}</p>
                    </>
                  )}

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button type="button" onClick={toContact} className={BTN_PRIMARY}>
                      {a.cta} <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
                    </button>
                    <button type="button" onClick={() => reset(true)} className={BTN_GHOST}>
                      <RotateCcw size={14} aria-hidden="true" /> {a.again}
                    </button>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-white/45">{a.disclaimer}</p>
                </motion.div>
              )}

              {phase === 'offtopic' && result && (
                <motion.div key="offtopic" {...FADE} className={PANEL}>
                  <PanelLabel>{a.label}</PanelLabel>
                  <p className="mt-3 text-base leading-relaxed text-white/85">{result.summary}</p>
                  <button type="button" onClick={() => reset(false)} className={cn(BTN_GHOST, 'mt-5')}>
                    <RotateCcw size={14} aria-hidden="true" /> {a.retry}
                  </button>
                </motion.div>
              )}

              {(phase === 'error' || phase === 'limit') && (
                <motion.div key="error" {...FADE} className={PANEL}>
                  <h2 className="font-display text-base font-bold text-white">{a.errorTitle}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">{phase === 'limit' ? a.limitBody : a.errorBody}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button type="button" onClick={toContact} className={BTN_PRIMARY}>
                      {a.errorCta} <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
                    </button>
                    {phase === 'error' && (
                      <button type="button" onClick={submit} className={BTN_GHOST}>
                        <RotateCcw size={14} aria-hidden="true" /> {a.retry}
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
            <dl className="grid grid-cols-3 sm:flex sm:flex-wrap items-stretch sm:items-center justify-center gap-2 sm:gap-3 w-full sm:w-auto">
              {h.stats.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col sm:flex-row sm:items-baseline items-center justify-center gap-0.5 sm:gap-2.5 rounded-2xl sm:rounded-full border border-white/10 bg-white/[0.04] px-2.5 sm:px-4 py-2.5 sm:py-2 backdrop-blur-md transition-all duration-300 hover:border-white/25 hover:bg-white/[0.08]"
                >
                  <dd className="font-display font-extrabold text-base sm:text-xl text-white leading-none">{s.value}</dd>
                  <dt className="font-mono-tech text-[9px] sm:text-[11px] uppercase tracking-wider text-white/55 text-center leading-tight">{s.label}</dt>
                </div>
              ))}
            </dl>
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 font-mono-tech text-xs font-bold text-white/85 hover:bg-white/10 hover:text-white transition-all"
            >
              {h.ctaSecondary} <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
