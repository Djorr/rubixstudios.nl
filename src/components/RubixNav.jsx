import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Image } from '@/components/ui/image';
import LanguageToggle from '@/components/LanguageToggle';
import { useT } from '@/lib/i18n';
import { LOGO_URL, NAV_LINKS } from '@/lib/site';
import { cn } from '@/lib/utils';

export default function RubixNav() {
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={cn('fixed top-0 inset-x-0 z-50 transition-all duration-300', scrolled ? 'py-3' : 'py-5')}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={cn(
            'flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300',
            scrolled ? 'glass shadow-lg shadow-black/5' : 'bg-transparent'
          )}
        >
          <a href="#top" className="flex items-center gap-3 group">
            <div className="relative h-11 w-11 rounded-xl overflow-hidden ring-1 ring-black/10 shadow-md">
              <Image src={LOGO_URL} alt="Rubix Studios logo" className="h-full w-full object-cover" />
            </div>
            <div className="leading-none">
              <span className="block font-display font-extrabold text-lg tracking-tight text-[#0A0A14]">
                Rubix<span className="text-[#FF0055]"> Studios</span>
              </span>
              <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#0A0A14]/45">
                {t.brand.tagline}
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3.5 py-2 rounded-lg font-mono-tech text-sm text-[#0A0A14]/65 hover:text-[#0A0A14] hover:bg-black/5 transition-colors"
              >
                {t.nav[l.key]}
              </a>
            ))}
            <LanguageToggle className="ml-2" />
            <a
              href="#contact"
              className="ml-2 inline-flex items-center gap-2 rounded-lg bg-[#FF0055] px-4 py-2 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
            >
              {t.nav.cta} →
            </a>
          </nav>

          <div className="md:hidden flex items-center gap-2">
            <LanguageToggle />
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg glass text-[#0A0A14]"
              onClick={() => setOpen((v) => !v)}
              aria-label={t.nav.menu}
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden mt-2 glass rounded-2xl p-3 flex flex-col gap-1 shadow-lg">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg font-mono-tech text-sm text-[#0A0A14]/80 hover:bg-black/5"
              >
                {t.nav[l.key]}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-lg bg-[#FF0055] px-4 py-3 font-mono-tech text-sm font-bold text-white"
            >
              {t.nav.cta} →
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
