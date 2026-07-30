import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { cn } from '@/lib/utils';

const LOGO_URL = 'https://media.base44.com/images/public/user_6a2439d3aa2a9c1a7ebf3010/9b881a731_IMG_9422.jpeg';

const LINKS = [
  { label: 'Diensten', href: '#diensten' },
  { label: 'Studio', href: '#studio' },
  { label: 'Proces', href: '#proces' },
  { label: 'Contact', href: '#contact' },
];

export default function RubixNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled ? 'py-3' : 'py-5'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={cn(
            'flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300',
            scrolled ? 'glass shadow-2xl shadow-black/40' : 'bg-transparent'
          )}
        >
          <a href="#top" className="flex items-center gap-3 group">
            <div className="relative h-11 w-11 rounded-xl overflow-hidden ring-1 ring-white/10 shadow-lg shadow-pink-500/20">
              <Image src={LOGO_URL} alt="Rubix Studios logo" className="h-full w-full object-cover" />
            </div>
            <div className="leading-none">
              <span className="block font-display font-extrabold text-lg tracking-tight text-white">
                Rubix<span className="text-[#FF0055]"> Studios</span>
              </span>
              <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/40">
                AI · Web · Automatisering
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 rounded-lg font-mono-tech text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-2 inline-flex items-center gap-2 rounded-lg bg-[#FF0055] px-4 py-2 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
            >
              Start project →
            </a>
          </nav>

          <button
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg glass text-white"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden mt-2 glass rounded-2xl p-3 flex flex-col gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg font-mono-tech text-sm text-white/80 hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-lg bg-[#FF0055] px-4 py-3 font-mono-tech text-sm font-bold text-white"
            >
              Start project →
            </a>
          </div>
        )}
      </div>
    </header>
  );
}