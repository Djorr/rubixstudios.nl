import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Footprints,
  Gamepad2,
  Github,
  Globe,
  Linkedin,
  Rocket,
  Sparkles,
  Utensils,
  Waves,
  X,
} from 'lucide-react';
import { Image } from '@/components/ui/image';
import { useT } from '@/lib/i18n';
import { FOUNDERS } from '@/lib/site';

const HOBBY_ICONS = {
  compass: Compass,
  sparkles: Sparkles,
  rocket: Rocket,
  gamepad: Gamepad2,
  utensils: Utensils,
  cpu: Cpu,
  footprints: Footprints,
  waves: Waves,
};

/**
 * Interactive animated founder dossier: full-screen spotlight with switcher between
 * La-Shawn, Thomas Berrens and Jaimy Putter, hobbies, team role, and links.
 */
export default function FounderModal({ activeKey, onSelect, onClose }) {
  const t = useT();
  const f = t.founder;
  const reduced = useReducedMotion();
  const dialogRef = useRef(null);

  const index = Math.max(
    0,
    FOUNDERS.findIndex((p) => p.key === activeKey)
  );
  const person = FOUNDERS[index];
  const copy = f.members[person.key];

  const step = useCallback(
    (delta) => {
      const next = FOUNDERS[(index + delta + FOUNDERS.length) % FOUNDERS.length];
      onSelect(next.key);
    },
    [index, onSelect]
  );

  // Lock body scroll and trap Escape / Arrow keys while open.
  useEffect(() => {
    const opener = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector('button[data-close]')?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, step]);

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="founder-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.22 }}
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#04040A]/85 backdrop-blur-xl"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Dynamic founder aura behind the modal */}
      <motion.div
        key={`aura-${person.key}`}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 0.45, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduced ? 0 : 0.55 }}
        className="pointer-events-none absolute h-[34rem] w-[34rem] rounded-full blur-[160px]"
        style={{ background: person.accent }}
        aria-hidden="true"
      />

      {/* Modal shell */}
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 24 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-[2rem] p-[1.5px] shadow-2xl shadow-black/70"
        style={{
          background: `linear-gradient(145deg, ${person.accent}dd, rgba(255,255,255,0.16) 45%, rgba(30,144,255,0.55))`,
        }}
      >
        <div
          className="relative rounded-[calc(2rem-1.5px)] bg-[#0A0A14]/95 overflow-hidden"
          style={{
            backgroundImage: `radial-gradient(circle at 12% 14%, ${person.accent}26, transparent 46%), radial-gradient(circle at 88% 85%, rgba(30,144,255,0.14), transparent 45%)`,
          }}
        >
          {/* Top switcher bar */}
          <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0A0A14]/90 backdrop-blur-md px-4 sm:px-6 py-3.5">
            <div className="flex items-center gap-1.5 sm:gap-2" role="tablist" aria-label="Team">
              {FOUNDERS.map((m) => {
                const isActive = m.key === person.key;
                return (
                  <button
                    key={m.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelect(m.key)}
                    className="relative flex items-center gap-2 rounded-full px-2.5 sm:px-3.5 py-1.5 font-mono-tech text-xs font-bold transition-colors"
                    style={{ color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.55)' }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="founder-switcher-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full border"
                        style={{
                          background: `${m.accent}22`,
                          borderColor: `${m.accent}88`,
                        }}
                      />
                    )}
                    <img
                      src={m.avatar}
                      alt=""
                      className="relative z-10 h-6 w-6 rounded-full object-cover object-top ring-1 ring-white/20"
                    />
                    <span className="relative z-10 hidden sm:inline">{m.realName}</span>
                    <span className="relative z-10 sm:hidden">{m.realName.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={f.modalPrev}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/75 hover:text-white hover:bg-white/10 transition-colors"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={f.modalNext}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/75 hover:text-white hover:bg-white/10 transition-colors"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                data-close
                onClick={onClose}
                aria-label={f.modalClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white hover:bg-[#FF0055] hover:border-transparent transition-colors"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Animated founder content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={person.key}
              initial={reduced ? { opacity: 0 } : { opacity: 0, x: 24 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, x: -24 }}
              transition={{ duration: reduced ? 0 : 0.28, ease: 'easeOut' }}
              className="p-5 sm:p-7 lg:p-8"
            >
              <div className="grid lg:grid-cols-[0.78fr_1.22fr] gap-6 lg:gap-9 items-start">
                {/* Left spotlight column: animated portrait + links + motto */}
                <div className="flex flex-col">
                  <motion.div
                    initial={reduced ? false : { scale: 0.92, rotate: -1.5 }}
                    animate={reduced ? false : { scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className="relative mx-auto w-full max-w-sm"
                  >
                    <motion.div
                      animate={
                        reduced
                          ? undefined
                          : { opacity: [0.35, 0.65, 0.35], scale: [0.98, 1.03, 0.98] }
                      }
                      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute -inset-3 rounded-[2rem] blur-2xl"
                      style={{ background: `linear-gradient(135deg, ${person.accent}, #1E90FF 55%, #FFD600)` }}
                      aria-hidden="true"
                    />
                    <div
                      className="relative rounded-[1.75rem] p-[2px]"
                      style={{ background: `linear-gradient(135deg, ${person.accent}, rgba(255,255,255,0.22), #1E90FF)` }}
                    >
                      <div className="relative aspect-square rounded-[calc(1.75rem-2px)] overflow-hidden bg-[#0E0E1A]">
                        <Image
                          src={person.avatar}
                          alt={`${person.realName}, ${copy.role}`}
                          className="h-full w-full object-cover object-top"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A14] via-[#0A0A14]/55 to-transparent" />
                        <div className="absolute left-3.5 right-3.5 bottom-3.5 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 backdrop-blur-md px-3 py-1 font-mono-tech text-[11px] text-white">
                            <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-pulse" />
                            {f.modalStatus}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Motto quote card */}
                  <motion.blockquote
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    animate={reduced ? false : { opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 }}
                    className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm italic text-white/80 leading-relaxed"
                    style={{ borderLeftWidth: '3px', borderLeftColor: person.accent }}
                  >
                    {copy.motto}
                  </motion.blockquote>

                  {/* Action links */}
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {person.linkedin && (
                      <a
                        href={person.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 min-w-[130px] items-center justify-center gap-2 rounded-xl bg-[#0A66C2] px-4 py-2.5 font-mono-tech text-xs font-bold text-white hover:bg-[#0b74dd] transition-colors"
                      >
                        <Linkedin size={15} aria-hidden="true" /> {f.linkedin} <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                    {person.github && (
                      <a
                        href={person.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 min-w-[130px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 font-mono-tech text-xs font-bold text-white hover:bg-white hover:text-[#07070D] transition-colors"
                      >
                        <Github size={15} aria-hidden="true" /> {person.handle} <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                    {person.website && (
                      <a
                        href={person.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 font-mono-tech text-xs font-bold text-white hover:bg-[#FFD600] hover:text-[#07070D] hover:border-transparent transition-colors"
                      >
                        <Globe size={15} aria-hidden="true" /> {f.website} (jaimyputter.nl) <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right dossier column: story, hobbies, core focus */}
                <div className="flex flex-col">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="inline-flex rounded-full px-3 py-1 font-mono-tech text-[11px] uppercase tracking-widest font-bold"
                      style={{ background: `${person.accent}22`, color: person.accent }}
                    >
                      {copy.role}
                    </span>
                    <span className="font-mono-tech text-xs text-white/50">{copy.knownAs}</span>
                  </div>

                  <h3 id="founder-modal-title" className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-white leading-tight">
                    {f.modalAboutTitle} {person.realName}
                  </h3>

                  <p className="mt-3.5 text-white/75 text-base leading-relaxed">{copy.story}</p>

                  {/* Tags */}
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {copy.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-lg border px-3 py-1 font-mono-tech text-xs font-bold"
                        style={
                          tag === 'GTM'
                            ? { borderColor: `${person.accent}77`, background: `${person.accent}1f`, color: '#FFFFFF' }
                            : { borderColor: 'rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.82)' }
                        }
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {/* Hobbies & outside of code */}
                  <div className="mt-5">
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-white/50">
                      {f.modalHobbiesTitle}
                    </div>
                    <div className="mt-2.5 grid sm:grid-cols-2 gap-2.5">
                      {copy.hobbies.map((hobby, hi) => {
                        const Icon = HOBBY_ICONS[hobby.icon] || Sparkles;
                        return (
                          <motion.div
                            key={hobby.title}
                            initial={reduced ? false : { opacity: 0, y: 14 }}
                            animate={reduced ? false : { opacity: 1, y: 0 }}
                            transition={{ delay: 0.08 + hi * 0.06, duration: 0.3 }}
                            whileHover={reduced ? undefined : { y: -3, scale: 1.01 }}
                            className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 hover:border-white/25 transition-colors"
                          >
                            <div className="flex items-center gap-2.5">
                              <span
                                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                                style={{ background: `${person.accent}22`, color: person.accent }}
                              >
                                <Icon size={16} aria-hidden="true" />
                              </span>
                              <div className="font-display font-bold text-sm text-white leading-tight">{hobby.title}</div>
                            </div>
                            <p className="mt-1.5 text-xs text-white/65 leading-relaxed">{hobby.desc}</p>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Core focus inside the team */}
                  <div className="mt-5">
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-white/50">
                      {f.modalFocusTitle}
                    </div>
                    <ul className="mt-2.5 space-y-2">
                      {copy.focus.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-white/80 leading-snug">
                          <Check size={16} className="shrink-0 mt-0.5" style={{ color: person.accent }} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Team bond strip */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-[#FF0055]/10 via-[#1E90FF]/10 to-[#FFD600]/10 px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start sm:items-center gap-3">
                  <span className="mt-1 sm:mt-0 h-2.5 w-2.5 shrink-0 rounded-full bg-[#22C55E] shadow-[0_0_12px_#22C55E]" />
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">{f.modalTeamBond}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
