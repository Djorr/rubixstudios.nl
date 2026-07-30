import { Instagram, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { Image } from '@/components/ui/image';

const LOGO_URL = 'https://media.base44.com/images/public/user_6a2439d3aa2a9c1a7ebf3010/9b881a731_IMG_9422.jpeg';

const LINKS = [
  { label: 'Diensten', href: '#diensten' },
  { label: 'Studio', href: '#studio' },
  { label: 'Proces', href: '#proces' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#08080F] pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl overflow-hidden ring-1 ring-white/10">
                <Image src={LOGO_URL} alt="Rubix Studios logo" className="h-full w-full object-cover" />
              </div>
              <div>
                <div className="font-display font-extrabold text-xl text-white">
                  Rubix<span className="text-[#FF0055]"> Studios</span>
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/40">
                  AI · Web · Automatisering
                </div>
              </div>
            </div>
            <p className="mt-5 text-white/50 text-sm max-w-xs leading-relaxed">
              Wij bouwen de toekomst, een blokje per keer. Vrolijk, krachtig en future-proof.
            </p>
          </div>

          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-widest text-white/40 mb-4">Navigatie</h4>
            <ul className="space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white/70 hover:text-[#00F0FF] transition-colors text-sm">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-widest text-white/40 mb-4">Volg de studio</h4>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
                { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:hello@rubixstudios.nl', label: 'E-mail' },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass text-white/70 hover:text-white hover:bg-[#FF0055] transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FF0055] px-5 py-3 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
            >
              Start je project →
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono-tech text-xs text-white/40">
            © {new Date().getFullYear()} Rubix Studios. Gebouwd met AI & liefde.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-mono-tech text-xs text-white/50 hover:text-white transition-colors"
          >
            Naar boven <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}