import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import LanguageToggle from '@/components/LanguageToggle';
import { useT } from '@/lib/i18n';
import { LOGO_URL, NAV_LINKS } from '@/lib/site';
import { cn } from '@/lib/utils';

/** `solid` keeps the dark bar behind the menu, for pages with a light background. */
export default function RubixNav({ solid = false }) {
  const t = useT();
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
    <header className={cn('fixed top-0 inset-x-0 z-50 transition-all duration-300', scrolled ? 'py-3' : 'py-5')}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#3457B8] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-sm focus:font-bold focus:text-white"
      >
        {t.nav.skip}
      </a>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={cn(
            'flex items-center justify-between rounded-2xl px-3 sm:px-4 py-2.5 transition-all duration-300',
            solid ? 'bg-[#0A0C12] shadow-lg shadow-black/20' : scrolled || open ? 'glass-dark shadow-lg shadow-black/40' : 'bg-transparent'
          )}
        >
          <a href="/#top" className="flex items-center gap-3 min-w-0 rounded-xl" aria-label="Rubix Studios">
            <div className="relative h-10 w-10 shrink-0 rounded-xl overflow-hidden ring-1 ring-white/15">
              <Image src={LOGO_URL} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="leading-none min-w-0">
              <span className="block font-display font-extrabold text-lg tracking-tight text-white">
                Rubix<span className="text-brand"> Studios</span>
              </span>
              <span className="hidden sm:block whitespace-nowrap font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/40">
                {t.brand.tagline}
              </span>
            </div>
          </a>

          <nav className="hidden xl:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-2 rounded-lg font-mono-tech text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
              >
                {t.nav[l.key]}
              </a>
            ))}
            <LanguageToggle className="ml-2" />
            <a
              href="/#contact"
              className="ml-2 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 font-mono-tech text-sm font-bold text-[#0A0C12] hover:bg-white/85 transition-colors"
            >
              {t.nav.cta} <ArrowRight size={14} />
            </a>
          </nav>

          <div className="xl:hidden flex items-center gap-2">
            <LanguageToggle />
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-colors"
              onClick={() => setOpen((v) => !v)}
              aria-label={t.nav.menu}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label={t.nav.menu} className="xl:hidden mt-2 glass-dark rounded-2xl p-3 flex flex-col gap-1 shadow-lg shadow-black/40">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg font-mono-tech text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors"
              >
                {t.nav[l.key]}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 font-mono-tech text-sm font-bold text-[#0A0C12]"
            >
              {t.nav.cta} <ArrowRight size={14} />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
