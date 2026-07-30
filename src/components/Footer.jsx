import { Instagram, Linkedin, Mail, ArrowUp, Clock, FileText } from 'lucide-react';
import { Image } from '@/components/ui/image';

const LOGO_URL = 'https://media.base44.com/images/public/user_6a2439d3aa2a9c1a7ebf3010/9b881a731_IMG_9422.jpeg';

const LINKS = [
  { label: 'Diensten', href: '#diensten' },
  { label: 'Reis', href: '#reis' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-black/10 bg-white pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl overflow-hidden ring-1 ring-black/10">
                <Image src={LOGO_URL} alt="Rubix Studios logo" className="h-full w-full object-cover" />
              </div>
              <div>
                <div className="font-display font-extrabold text-xl text-[#0A0A14]">
                  Rubix<span className="text-[#FF0055]"> Studios</span>
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#0A0A14]/40">
                  AI · Web · Automatisering
                </div>
              </div>
            </div>
            <p className="mt-5 text-[#0A0A14]/50 text-sm max-w-xs leading-relaxed">
              Wij bouwen de toekomst, een blokje per keer. Vrolijk, krachtig en future-proof.
            </p>
          </div>

          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-widest text-[#0A0A14]/40 mb-4">Navigatie</h4>
            <ul className="space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[#0A0A14]/70 hover:text-[#FF0055] transition-colors text-sm">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-widest text-[#0A0A14]/40 mb-4">Bereikbaar</h4>
            <div className="flex items-start gap-3 text-sm text-[#0A0A14]/70">
              <Clock size={18} className="text-[#00C2A8] shrink-0 mt-0.5" />
              <div>
                <div>Maandag t/m vrijdag</div>
                <div className="font-mono-tech text-[#0A0A14]">09:00 – 17:00</div>
              </div>
            </div>
            <a href="mailto:contact@rubixstudios.nl" className="mt-4 flex items-center gap-3 text-sm text-[#0A0A14]/70 hover:text-[#FF0055] transition-colors">
              <Mail size={18} className="text-[#FF0055] shrink-0" />
              <span className="font-mono-tech">contact@rubixstudios.nl</span>
            </a>
          </div>

          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-widest text-[#0A0A14]/40 mb-4">Volg de studio</h4>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
                { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:contact@rubixstudios.nl', label: 'E-mail' },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="inline-flex h-11 w-11 items-center justify-center rounded-xl card-soft text-[#0A0A14]/70 hover:text-white hover:bg-[#FF0055] transition-colors">
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
            <a href="#contact" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FF0055] px-5 py-3 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink">
              Start je project →
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-tech text-xs text-[#0A0A14]/40">
            <span>© {new Date().getFullYear()} Rubix Studios</span>
            <a href="/algemene-voorwaarden" className="hover:text-[#FF0055] transition-colors flex items-center gap-1">
              <FileText size={12} /> Algemene voorwaarden
            </a>
            <a href="/privacybeleid" className="hover:text-[#FF0055] transition-colors flex items-center gap-1">
              <FileText size={12} /> Privacybeleid
            </a>
          </div>
          <a href="#top" className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#0A0A14]/50 hover:text-[#0A0A14] transition-colors">
            Naar boven <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}