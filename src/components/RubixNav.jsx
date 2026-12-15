import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import LanguageToggle from '@/components/LanguageToggle';
import { useT } from '@/lib/i18n';
import { LOGO_URL, NAV_LINKS } from '@/lib/site';
import { cn } from '@/lib/utils';

export default function RubixNav() {
  const t = useT();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: close on Escape and when the viewport grows past the breakpoint.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 1280px)');
    const onChange = (e) => e.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onChange);
    };
  }, [open]);

  return (
    <header className={cn('fixed top-0 inset-x-0 z-50 transition-all duration-300', scrolled ? 'py-2.5 sm:py-3' : 'py-3 sm:py-5')}>
      {!reduced && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#FF0055] via-[#FFD600] to-[#00C2A8]"
          style={{ scaleX: progress }}
        />
      )}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#FF0055] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-sm focus:font-bold focus:text-white"
      >
        {t.nav.skip}
      </a>
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <div
          className={cn(
            'flex items-center justify-between gap-2 rounded-2xl px-2.5 sm:px-4 py-2 sm:py-2.5 transition-all duration-300',
            scrolled || open ? 'glass-dark shadow-lg shadow-black/40' : 'bg-[#07070D]/75 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none border border-white/[0.06] sm:border-transparent'
          )}
        >
          <Link to="/" className="flex items-center gap-2 sm:gap-3 min-w-0 rounded-xl" aria-label="Rubix Studios">
            <div className="relative h-8 w-8 sm:h-10 sm:w-10 shrink-0 rounded-lg sm:rounded-xl overflow-hidden ring-1 ring-white/15">
              <Image src={LOGO_URL} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="leading-none min-w-0">
              <span className="block font-display font-extrabold text-[15px] sm:text-lg tracking-tight text-white truncate">
                Rubix<span className="text-[#FF0055]"> Studios</span>
              </span>
              <span className="hidden sm:block whitespace-nowrap font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/40">
                {t.brand.tagline}
              </span>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            {NAV_LINKS.map((l) =>
              l.href.includes('#') ? (
                <a
                  key={l.href}
                  href={l.href}
                  className="px-3 py-2 rounded-lg font-mono-tech text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {t.nav[l.key]}
                </a>
              ) : (
                <Link
                  key={l.href}
                  to={l.href}
                  className="px-3 py-2 rounded-lg font-mono-tech text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {t.nav[l.key]}
                </Link>
              )
            )}
            <LanguageToggle className="ml-2" />
            <a
              href="/#contact"
              className="ml-2 inline-flex items-center gap-2 rounded-lg bg-[#FF0055] px-4 py-2 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
            >
              {t.nav.cta} <ArrowRight size={14} />
            </a>
          </nav>

          <div className="xl:hidden flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LanguageToggle />
            <button
              type="button"
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-colors"
              onClick={() => setOpen((v) => !v)}
              aria-label={t.nav.menu}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={t.nav.menu}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: reduced ? 0 : 0.2, ease: 'easeOut' }}
            className="xl:hidden mt-2 glass-dark rounded-2xl p-3 flex flex-col gap-1 shadow-lg shadow-black/40 origin-top"
          >
            {NAV_LINKS.map((l) =>
              l.href.includes('#') ? (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-lg font-mono-tech text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {t.nav[l.key]}
                </a>
              ) : (
                <Link
                  key={l.href}
                  to={l.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-lg font-mono-tech text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {t.nav[l.key]}
                </Link>
              )
            )}
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF0055] px-4 py-3 font-mono-tech text-sm font-bold text-white"
            >
              {t.nav.cta} <ArrowRight size={14} />
            </a>
          </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
