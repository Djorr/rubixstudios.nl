import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowRight } from 'lucide-react';
import Cube3D from '@/components/three/Cube3D';
import { useT } from '@/lib/i18n';
import { IDEA_EVENT, IDEA_STORAGE_KEY } from '@/lib/site';
import { cn } from '@/lib/utils';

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
  const t = useT();
  const h = t.hero;
  const [kind, setKind] = useState('business');
  const [idea, setIdea] = useState('');
  const fieldRef = useRef(null);
  const word = useRotating(h.rotating);
  const placeholder = useTypewriter(h.prompt.examples[kind], idea === '');

  // Hand the idea to the contact form and take the visitor there.
  const submit = (e) => {
    e?.preventDefault();
    const text = idea.trim();
    if (text) {
      try {
        window.sessionStorage.setItem(IDEA_STORAGE_KEY, text);
      } catch {
        // No storage (private mode): the event below still delivers it.
      }
      window.dispatchEvent(new CustomEvent(IDEA_EVENT, { detail: text }));
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="relative isolate min-h-[100svh] flex items-center overflow-hidden pt-28 pb-16 sm:pb-20">
      <div className="absolute inset-0 -z-10 grid-bg-dark" />
      {/* Phones get gradients instead of the blurred glows below (see index.css). */}
      <div
        className="absolute inset-0 -z-10 md:hidden"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 0% 0%, rgba(255,0,85,0.28), transparent 55%), radial-gradient(circle at 100% 45%, rgba(30,144,255,0.22), transparent 55%), radial-gradient(circle at 30% 100%, rgba(0,194,168,0.16), transparent 55%)',
        }}
      />
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-[#FF0055]/25 blur-[140px]" />
        <div className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-[#1E90FF]/20 blur-[140px]" />
        <div className="absolute -bottom-40 left-1/4 h-[28rem] w-[28rem] rounded-full bg-[#00C2A8]/15 blur-[140px]" />
      </div>

      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
          {/* A real Rubik's cube that scrambles and solves itself. Desktop only, and only when there is room. */}
          <Cube3D mode="solve" className="pointer-events-none mx-auto -mt-8 mb-2 h-[180px] w-[180px] [@media(max-height:860px)]:hidden" />

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 mb-6">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#32CD32] opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#32CD32]" />
            </span>
            <span className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.16em] text-white/70">{h.badge}</span>
          </div>

          <h1 className="font-display font-extrabold leading-[1.02] tracking-tight text-white text-[2.05rem] sm:text-6xl lg:text-7xl">
            <span className="block text-white/55">{h.line1}</span>
            <span className="block">
              <span className="text-gradient-rubix">{h.lineGradient}</span> {h.line2}
            </span>
            {/* The full list is there for screen readers; the animation is decoration. */}
            <span className="sr-only">{h.rotating.join(', ')}</span>
            <span className="relative block h-[1.15em] overflow-hidden" aria-hidden="true">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={word}
                  initial={{ y: '60%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: '-60%', opacity: 0 }}
                  transition={{ duration: 0.38, ease: 'easeOut' }}
                  className="absolute inset-x-0 top-0 whitespace-nowrap"
                >
                  {word}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-white/65 leading-relaxed">{h.lead}</p>

          <form onSubmit={submit} className="relative mx-auto mt-9 max-w-2xl text-left">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#FF0055]/30 via-[#1E90FF]/20 to-[#00C2A8]/30 blur-2xl" aria-hidden="true" />
            <div className="relative rounded-3xl border border-white/10 bg-[#0C0C16]/95 p-4 sm:p-5 shadow-2xl shadow-black/60 transition-colors focus-within:border-white/25">
              <label htmlFor="hero-idea" className="sr-only">{h.prompt.label}</label>
              <textarea
                id="hero-idea"
                ref={fieldRef}
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) submit(e);
                }}
                rows={2}
                placeholder={placeholder}
                className="block w-full resize-none bg-transparent px-1 text-base sm:text-lg text-white placeholder-white/40 outline-none focus-visible:outline-none"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <div role="group" aria-label={h.prompt.kindLabel} className="flex gap-2">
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
                        'rounded-full px-3 sm:px-4 py-2 font-mono-tech text-xs font-bold transition-colors',
                        kind === k ? 'bg-white text-[#07070D]' : 'border border-white/10 bg-white/5 text-white/65 hover:text-white'
                      )}
                    >
                      {h.prompt.kinds[k]}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  className="group ml-auto inline-flex items-center gap-2 rounded-full bg-[#FF0055] py-2 pl-4 pr-2 font-mono-tech text-xs font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
                >
                  {h.prompt.send}
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                    <ArrowUp size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              </div>
            </div>
          </form>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <dl className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {h.stats.map((s) => (
                <div key={s.label} className="flex items-baseline gap-2">
                  <dt className="order-2 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-white/55">{s.label}</dt>
                  <dd className="font-display font-extrabold text-xl text-white">{s.value}</dd>
                </div>
              ))}
            </dl>
            <a href="#portfolio" className="group inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-white/80 hover:text-white">
              {h.ctaSecondary} <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
