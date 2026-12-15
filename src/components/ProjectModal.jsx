import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, X, Check, ExternalLink } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { pick } from '@/lib/work';
import { cn } from '@/lib/utils';

/** Full-screen project viewer: image carousel with thumbnails plus the project write-up. */
export default function ProjectModal({ project, startIndex = 0, onClose }) {
  const { lang, t } = useI18n();
  const [index, setIndex] = useState(startIndex);
  const touchX = useRef(null);
  const thumbsRef = useRef(null);
  const dialogRef = useRef(null);
  const images = project.images;
  const count = images.length;
  const titleId = `project-${project.key}-title`;

  const go = useCallback((delta) => setIndex((i) => (i + delta + count) % count), [count]);

  // Lock page scroll, move focus into the dialog (close button) and give it back on close.
  useEffect(() => {
    const opener = document.activeElement;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector('button[data-close]')?.focus();
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      // Keep Tab inside the dialog while it is open.
      if (e.key === 'Tab') {
        const dialog = dialogRef.current;
        const items = Array.from(dialog?.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])') || []);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const outside = !dialog.contains(document.activeElement);
        if (e.shiftKey && (document.activeElement === first || outside)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || outside)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, onClose]);

  useEffect(() => {
    thumbsRef.current?.children[index]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [index]);

  // Preload the neighbours so arrowing through the carousel does not flash.
  useEffect(() => {
    if (count < 2) return;
    [images[(index + 1) % count], images[(index - 1 + count) % count]].forEach((im) => {
      const img = new window.Image();
      img.src = im.src;
    });
  }, [index, images, count]);

  const current = images[index];
  const hasImages = count > 0;
  const highlights = pick(project.highlights, lang);

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm overflow-y-auto lg:overflow-hidden"
      onClick={onClose}
    >
      <div
        className={cn('min-h-full lg:h-full flex flex-col lg:flex-row', !hasImages && 'items-center justify-center p-4')}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Viewer */}
        {hasImages && (
        <div className="relative flex flex-col lg:flex-1 min-w-0 bg-black">
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
            <div className="min-w-0">
              <div className="font-display font-bold text-white truncate">{pick(project.title, lang)}</div>
              <div className="font-mono-tech text-[11px] text-white/55" aria-live="polite">
                {index + 1} / {count} · {pick(current.cap, lang)}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                to={`/werk/${project.key}`}
                onClick={onClose}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 font-mono-tech text-[11px] font-bold text-white/85 hover:bg-white hover:text-[#07070D] transition-colors"
              >
                {t.servicePageUi.viewCase} <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
              <button
                type="button"
                data-close
                onClick={onClose}
                aria-label={t.showcase.close}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center min-h-[42vh] lg:min-h-0 p-2 sm:p-4 select-none"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current == null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <img
              key={current.src}
              src={current.src}
              alt={pick(current.cap, lang)}
              decoding="async"
              className="max-h-[58vh] lg:max-h-full max-w-full object-contain rounded-lg"
            />
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t.showcase.prev}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white ring-1 ring-white/20 hover:bg-black/80 transition-colors"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t.showcase.next}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white ring-1 ring-white/20 hover:bg-black/80 transition-colors"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}
          </div>

          <div ref={thumbsRef} className="flex gap-2 overflow-x-auto px-3 py-3 border-t border-white/10 [scrollbar-width:thin]">
            {images.map((im, i) => (
              <button
                key={im.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={pick(im.cap, lang)}
                aria-current={i === index || undefined}
                className={cn(
                  'h-14 w-20 sm:h-16 sm:w-24 shrink-0 overflow-hidden rounded-md ring-2 transition',
                  i === index ? 'ring-white' : 'ring-transparent opacity-50 hover:opacity-100 focus-visible:opacity-100'
                )}
              >
                <img src={im.src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        )}

        {/* Write-up */}
        <aside
          className={cn(
            'relative lg:w-[400px] lg:shrink-0 lg:overflow-y-auto bg-[#0B0B14] p-6',
            hasImages ? 'border-t lg:border-t-0 lg:border-l border-white/10' : 'w-full max-w-lg rounded-3xl border border-white/10 lg:h-auto'
          )}
        >
          {!hasImages && (
            <button
              type="button"
              data-close
              onClick={onClose}
              aria-label={t.showcase.close}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <X size={20} />
            </button>
          )}
          <span
            className="inline-flex rounded-full px-3 py-1 font-mono-tech text-[11px] uppercase tracking-widest font-bold"
            style={{ background: `${project.color}22`, color: project.color }}
          >
            {pick(project.tag, lang)}
          </span>
          <h3 id={titleId} className="mt-3 font-display font-extrabold text-3xl text-white">{pick(project.title, lang)}</h3>
          <div className="font-mono-tech text-xs text-white/55 mt-1">{project.period}</div>
          <p className="mt-4 text-white/70 leading-relaxed">{pick(project.summary, lang)}</p>

          {project.stats && (
            <dl className="mt-5 grid grid-cols-3 gap-2">
              {project.stats.map((s) => (
                <div key={s.value} className="rounded-xl bg-white/5 p-3">
                  <dd className="font-display font-extrabold text-xl" style={{ color: project.color }}>{s.value}</dd>
                  <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-white/55 leading-tight">{pick(s.label, lang)}</dt>
                </div>
              ))}
            </dl>
          )}

          {highlights && (
            <ul className="mt-6 space-y-2.5">
              {highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm text-white/75 leading-snug">
                  <Check size={16} className="shrink-0 mt-0.5" style={{ color: project.color }} /> {h}
                </li>
              ))}
            </ul>
          )}

          {project.note && (
            <p className="mt-6 rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3 py-2 text-xs text-[#FCD34D]">
              {pick(project.note, lang)}
            </p>
          )}

          <div className="mt-6 font-mono-tech text-[10px] uppercase tracking-widest text-white/55">{t.showcase.builtWith}</div>
          <ul className="mt-2 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono-tech text-xs text-white/75">{s}</li>
            ))}
          </ul>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 font-mono-tech text-sm font-bold text-white hover:bg-white/10 transition-colors"
            >
              {t.showcase.visitLive} <ExternalLink size={14} />
            </a>
          )}

          <a
            href="/#contact"
            onClick={onClose}
            className="mt-3 flex items-center justify-center rounded-xl bg-[#FF0055] px-5 py-3.5 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors"
          >
            {t.showcase.cta}
          </a>
        </aside>
      </div>
    </div>,
    document.body
  );
}
