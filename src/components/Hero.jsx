import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUp, ArrowRight, CheckCircle2, Loader2, Mic, MicOff, Sparkles } from 'lucide-react';
import Cube3D from '@/components/three/Cube3D';
import { useSpeechToText } from '@/hooks/use-speech';
import { IDEA_MAX } from '@/lib/analyzer';
import { useAnalyzer } from '@/lib/AnalyzerContext';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const FADE = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: { duration: 0.28 } };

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

export default function Hero() {
  const { t, lang } = useI18n();
  const h = t.hero;
  const f = t.floatingAi;
  const {
    kind,
    setKind,
    idea,
    setIdea,
    leadName,
    setLeadName,
    leadPhone,
    setLeadPhone,
    phase,
    validationError,
    setValidationError,
    tooShort,
    missingContact,
    loading,
    setHeroInView,
    submit: submitAnalysis,
  } = useAnalyzer();

  const speech = useSpeechToText({
    lang,
    onResult: (spoken) => {
      setIdea(spoken.slice(0, IDEA_MAX));
      if (validationError === 'tooShort') setValidationError('');
    },
  });

  const fieldRef = useRef(null);
  const sectionRef = useRef(null);
  const formWrapRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 65]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, reduced ? 1 : 0.35]);
  const cubeY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -45]);
  const word = useRotating(h.rotating);
  const placeholder = useTypewriter(h.prompt.examples[kind], idea === '');

  // Track whether the hero analyzer is visible so the floating bottom-right widget appears as you scroll past it.
  useEffect(() => {
    const el = formWrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        setHeroInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      setHeroInView(false);
    };
  }, [setHeroInView]);

  const submit = (e) => {
    speech.stop();
    const ok = submitAnalysis(e);
    if (!ok) fieldRef.current?.focus();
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

          <form ref={formWrapRef} onSubmit={submit} className="relative mx-auto mt-7 sm:mt-10 max-w-2xl text-left">
            <div className="relative rounded-2xl sm:rounded-[1.6rem] bg-[#0D0E16]/95 p-3.5 sm:p-5 metal-rim transition-colors duration-300 focus-within:border-white/25">
              <label htmlFor="hero-idea" className="sr-only">{h.prompt.label}</label>
              <textarea
                id="hero-idea"
                ref={fieldRef}
                value={idea}
                onChange={(e) => {
                  setIdea(e.target.value);
                  if (validationError === 'tooShort') setValidationError('');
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

              {/* Required compact Name & Phone row before starting analysis */}
              <div className="mt-3 pt-3 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={leadName}
                  onChange={(e) => {
                    setLeadName(e.target.value);
                    if (missingContact) setValidationError('');
                  }}
                  placeholder={h.prompt.namePlaceholder}
                  aria-label={h.prompt.namePlaceholder}
                  aria-invalid={(missingContact && !leadName.trim()) || undefined}
                  className={cn(
                    'w-full rounded-xl border bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-[#FF0055]',
                    missingContact && !leadName.trim() ? 'border-[#FF0055] bg-[#FF0055]/10' : 'border-white/10'
                  )}
                />
                <input
                  type="tel"
                  name="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={leadPhone}
                  onChange={(e) => {
                    setLeadPhone(e.target.value);
                    if (missingContact) setValidationError('');
                  }}
                  placeholder={h.prompt.phonePlaceholder}
                  aria-label={h.prompt.phonePlaceholder}
                  aria-invalid={(missingContact && !leadPhone.trim()) || undefined}
                  className={cn(
                    'w-full rounded-xl border bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-[#FF0055]',
                    missingContact && !leadPhone.trim() ? 'border-[#FF0055] bg-[#FF0055]/10' : 'border-white/10'
                  )}
                />
              </div>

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
                <div className="flex items-center gap-2 sm:ml-auto">
                  {speech.supported && (
                    <button
                      type="button"
                      onClick={speech.toggle}
                      aria-pressed={speech.listening}
                      title={speech.listening ? h.prompt.micStop : h.prompt.micStart}
                      className={cn(
                        'inline-flex items-center justify-center gap-1.5 rounded-full border px-3.5 py-2.5 font-mono-tech text-xs font-semibold transition-all',
                        speech.listening
                          ? 'border-[#FF0055] bg-[#FF0055]/20 text-[#FF4D8D] animate-pulse'
                          : 'border-white/15 bg-white/[0.05] text-white/80 hover:border-white/30 hover:text-white'
                      )}
                    >
                      {speech.listening ? <MicOff size={14} aria-hidden="true" /> : <Mic size={14} aria-hidden="true" />}
                      <span>{speech.listening ? h.prompt.micStop : h.prompt.micStart}</span>
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] py-1.5 pl-4 pr-1.5 font-mono-tech text-xs font-semibold text-white hover:bg-white hover:text-[#07070D] transition-all disabled:opacity-70"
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
            </div>
            <p
              id="hero-idea-note"
              role={validationError ? 'alert' : undefined}
              className={cn('relative mt-3 px-2 text-center text-xs', validationError ? 'text-[#FF6B9A]' : 'text-white/40')}
            >
              {tooShort ? h.prompt.tooShort : missingContact ? h.prompt.missingContact : h.prompt.note}
            </p>
          </form>

          {/* Compact live handoff indicator — full progress & result appear in the bottom-right dock -> /analyse */}
          <div aria-live="polite" className="mx-auto max-w-2xl">
            <AnimatePresence mode="wait" initial={false}>
              {loading && (
                <motion.div
                  key="hero-loading-hint"
                  {...FADE}
                  className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-[#1E90FF]/35 bg-[#1E90FF]/10 px-4 py-2 font-mono-tech text-xs text-white/85"
                >
                  <Loader2 size={14} className="animate-spin text-[#1E90FF]" aria-hidden="true" />
                  <span>{f.loadingTitle} ({f.loadingSub})</span>
                </motion.div>
              )}

              {(phase === 'result' || phase === 'offtopic') && (
                <motion.div key="hero-finished-hint" {...FADE} className="mt-4">
                  <Link
                    to="/analyse"
                    className="group inline-flex items-center gap-2.5 rounded-full border border-[#00C2A8]/50 bg-[#00C2A8]/15 px-5 py-2.5 font-mono-tech text-xs font-bold text-white hover:bg-[#00C2A8]/25 transition-colors"
                  >
                    <CheckCircle2 size={15} className="text-[#00C2A8]" aria-hidden="true" />
                    <span>{f.finishedTitle}</span>
                    <span className="inline-flex items-center gap-1 text-[#00C2A8]">
                      {f.finishedCta}
                      <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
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
