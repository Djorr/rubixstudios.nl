import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUp, CheckCircle2, Loader2, Mic, MicOff, Sparkles, X } from 'lucide-react';
import { useSpeechToText } from '@/hooks/use-speech';
import { IDEA_MAX } from '@/lib/analyzer';
import { useAnalyzer } from '@/lib/AnalyzerContext';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';

/**
 * Floating bottom-right AI Analyzer dock:
 * - Automatically springs OPEN bottom-right once the visitor scrolls past the Hero analyzer
 *   (and can be dismissed/minimized anytime with the X button).
 * - Supports live voice dictation (Web Speech API) + requires Name & Phone before starting.
 * - Collapses into an animated live progress badge while running in the background,
 *   then pops an animated "FINISHED" notification linking directly to /analyse.
 */
export default function FloatingAnalyzerWidget() {
  const { t, lang } = useI18n();
  const f = t.floatingAi;
  const h = t.hero;
  const reduced = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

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
    step,
    validationError,
    setValidationError,
    tooShort,
    missingContact,
    loading,
    heroInView,
    submit,
  } = useAnalyzer();

  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const speech = useSpeechToText({
    lang,
    onResult: (spoken) => {
      setIdea(spoken.slice(0, IDEA_MAX));
      if (validationError === 'tooShort') setValidationError('');
    },
  });

  const isHome = location.pathname === '/';
  const isAnalysisPage = location.pathname === '/analyse';
  const isFinished = phase === 'result' || phase === 'offtopic';
  const isError = phase === 'error' || phase === 'limit';
  // Always appear bottom-right while loading/finished/error (even at the top of Home!),
  // or whenever the visitor scrolls past the Hero / visits another page.
  const shouldShow = !isAnalysisPage && (loading || isFinished || isError || !isHome || !heroInView);

  // Auto-open the floating analyzer box on desktop (>= 768px) when scrolling past the Hero;
  // on phones keep it as a clean floating pill so the page stays super readable until tapped.
  useEffect(() => {
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 768;
    if (isDesktop && !isAnalysisPage && (!isHome || !heroInView) && phase === 'idle' && !dismissed) {
      setExpanded(true);
    }
    if (isHome && heroInView && phase === 'idle') {
      setExpanded(false);
      speech.stop();
    }
  }, [isAnalysisPage, isHome, heroInView, phase, dismissed]);

  if (isAnalysisPage) return null;

  const onFormSubmit = (e) => {
    speech.stop();
    const ok = submit(e);
    if (ok) {
      // Collapse immediately into the live background progress pill so the visitor can keep browsing!
      setExpanded(false);
    }
  };

  const dismissDrawer = () => {
    speech.stop();
    setExpanded(false);
    setDismissed(true);
  };

  const openResultPage = () => {
    speech.stop();
    setExpanded(false);
    navigate('/analyse');
  };

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          key="floating-ai-dock"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 max-w-[calc(100vw-2rem)]"
        >
          {/* Auto-opened / Expandable AI Analyzer Card with Voice + Name & Phone */}
          <AnimatePresence>
            {expanded && !loading && !isFinished && (
              <motion.div
                key="floating-ai-drawer"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 240, damping: 22 }}
                className="w-[340px] sm:w-[390px] max-w-full rounded-3xl border border-white/15 bg-[#0C0D16]/96 p-4 sm:p-5 shadow-2xl shadow-black/85 backdrop-blur-xl"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#FF0055]/20 text-[#FF0055]">
                      <Sparkles size={15} aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-display text-sm font-bold text-white leading-tight">{f.drawerTitle}</div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-white/45">
                        Rubix Studios AI
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={dismissDrawer}
                    aria-label={f.minimize}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-white/50 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <X size={15} />
                  </button>
                </div>

                <p className="mt-2.5 text-xs text-white/60 leading-relaxed">{f.drawerSub}</p>

                <form onSubmit={onFormSubmit} className="mt-3.5 space-y-2.5">
                  <div className="flex gap-1.5">
                    {['business', 'idea'].map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setKind(k)}
                        aria-pressed={kind === k}
                        className={cn(
                          'flex-1 rounded-full px-3 py-1.5 font-mono-tech text-[11px] font-semibold transition-colors',
                          kind === k
                            ? 'bg-white text-[#07070D]'
                            : 'border border-white/10 bg-white/[0.04] text-white/60 hover:text-white'
                        )}
                      >
                        {h.prompt.kinds[k]}
                      </button>
                    ))}
                  </div>

                  {/* Idea textarea with inline mic trigger */}
                  <div className="relative">
                    <textarea
                      value={idea}
                      onChange={(e) => {
                        setIdea(e.target.value);
                        if (validationError === 'tooShort') setValidationError('');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) onFormSubmit(e);
                      }}
                      rows={3}
                      maxLength={IDEA_MAX}
                      placeholder={h.prompt.examples[kind][0]}
                      className={cn(
                        'block w-full resize-none rounded-2xl border bg-white/[0.04] p-3 pr-11 text-sm text-white placeholder-white/35 focus:border-[#FF0055] focus:outline-none',
                        tooShort ? 'border-[#FF0055]' : 'border-white/10'
                      )}
                    />
                    {speech.supported && (
                      <button
                        type="button"
                        onClick={speech.toggle}
                        aria-pressed={speech.listening}
                        aria-label={speech.listening ? h.prompt.micStop : h.prompt.micStart}
                        title={speech.listening ? h.prompt.micStop : h.prompt.micStart}
                        className={cn(
                          'absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-xl border transition-all',
                          speech.listening
                            ? 'border-[#FF0055] bg-[#FF0055] text-white animate-pulse'
                            : 'border-white/15 bg-white/[0.08] text-white/80 hover:bg-white/15 hover:text-white'
                        )}
                      >
                        {speech.listening ? <MicOff size={14} aria-hidden="true" /> : <Mic size={14} aria-hidden="true" />}
                      </button>
                    )}
                  </div>

                  {/* Required compact Name & Phone row */}
                  <div className="grid grid-cols-2 gap-2">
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
                      className={cn(
                        'w-full rounded-xl border bg-white/[0.04] px-3 py-2 text-xs text-white placeholder-white/40 focus:border-[#FF0055] focus:outline-none',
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
                      className={cn(
                        'w-full rounded-xl border bg-white/[0.04] px-3 py-2 text-xs text-white placeholder-white/40 focus:border-[#FF0055] focus:outline-none',
                        missingContact && !leadPhone.trim() ? 'border-[#FF0055] bg-[#FF0055]/10' : 'border-white/10'
                      )}
                    />
                  </div>

                  {validationError && (
                    <p role="alert" className="font-mono-tech text-[11px] text-[#FF6B9A]">
                      {tooShort ? h.prompt.tooShort : h.prompt.missingContact}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FF0055] px-4 py-2.5 font-mono-tech text-xs font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink disabled:opacity-70"
                  >
                    <Sparkles size={13} aria-hidden="true" />
                    <span>{h.prompt.send}</span>
                    <ArrowUp size={13} aria-hidden="true" />
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact floating bottom-right status pill */}
          {loading ? (
            <motion.div
              key="pill-loading"
              initial={reduced ? { opacity: 0 } : { scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative flex items-center gap-3 rounded-2xl border border-[#1E90FF]/45 bg-[#0C0E1A]/95 px-4 py-3 text-left shadow-2xl shadow-black/80 backdrop-blur-xl"
            >
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1E90FF]/18 text-[#1E90FF]">
                <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              </span>
              <div className="min-w-0 pr-1">
                <div className="flex items-center gap-2">
                  <span className="font-display text-xs sm:text-sm font-bold text-white">{f.loadingTitle}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1E90FF] animate-ping" aria-hidden="true" />
                </div>
                <div className="font-mono-tech text-[10px] text-white/60 truncate max-w-[180px] sm:max-w-[220px]">
                  {h.analysis.steps[step] || f.loadingSub}
                </div>
              </div>
            </motion.div>
          ) : isFinished ? (
            <motion.button
              key="pill-finished"
              type="button"
              onClick={openResultPage}
              initial={reduced ? { opacity: 0 } : { scale: 0.85, y: 12, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="group relative rounded-2xl p-[1.5px] border-beam shadow-2xl shadow-black/80"
            >
              <div className="flex items-center gap-3 rounded-[15px] bg-[#0B0D16]/96 px-4 py-3 text-left">
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00C2A8]/20 text-[#00C2A8]">
                  <CheckCircle2 size={19} aria-hidden="true" />
                  <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00C2A8] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00C2A8]" />
                  </span>
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-full bg-[#00C2A8]/20 px-2 py-0.5 font-mono-tech text-[9px] font-bold uppercase tracking-wider text-[#00C2A8]">
                      {f.finishedBadge}
                    </span>
                  </div>
                  <div className="mt-0.5 font-display text-xs sm:text-sm font-bold text-white leading-tight">
                    {f.finishedTitle}
                  </div>
                  <div className="mt-0.5 inline-flex items-center gap-1 font-mono-tech text-[10px] font-semibold text-[#FF4D8D] group-hover:text-white transition-colors">
                    <span>{f.finishedCta}</span>
                    <ArrowRight size={11} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </motion.button>
          ) : isError ? (
            <motion.button
              key="pill-error"
              type="button"
              onClick={() => {
                setDismissed(false);
                setExpanded(true);
              }}
              className="flex items-center gap-2.5 rounded-full border border-[#FF0055]/45 bg-[#0D0E16]/95 px-4 py-2.5 font-mono-tech text-xs font-bold text-white shadow-2xl shadow-black/80"
            >
              <Sparkles size={14} className="text-[#FF0055]" aria-hidden="true" />
              <span>{f.errorTitle} · {f.errorCta}</span>
            </motion.button>
          ) : !expanded ? (
            <motion.button
              key="pill-idle"
              type="button"
              onClick={() => {
                setDismissed(false);
                setExpanded(true);
              }}
              whileHover={reduced ? undefined : { scale: 1.03 }}
              whileTap={reduced ? undefined : { scale: 0.97 }}
              className="group flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0C0D16]/95 pl-3 pr-4 py-2.5 shadow-2xl shadow-black/80 hover:border-[#FF0055]/60 transition-colors backdrop-blur-xl"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FF0055] text-white shadow-lg shadow-[#FF0055]/35">
                <Sparkles size={15} aria-hidden="true" />
              </span>
              <div className="text-left">
                <div className="font-display text-xs sm:text-sm font-bold text-white leading-tight">
                  {f.pillIdle}
                </div>
                <div className="hidden sm:block font-mono-tech text-[10px] text-white/50">
                  {f.pillSub}
                </div>
              </div>
            </motion.button>
          ) : null}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
