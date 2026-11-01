import { Linkedin, Mail, ArrowUp, Clock, FileText } from 'lucide-react';
import { Image } from '@/components/ui/image';
import LanguageToggle from '@/components/LanguageToggle';
import { useT } from '@/lib/i18n';
import { CONTACT_EMAIL, LINKEDIN_URL, LOGO_URL, NAV_LINKS } from '@/lib/site';

export default function Footer() {
  const t = useT();

  return (
    <footer className="relative border-t border-white/10 bg-[#05050A] pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0 rounded-xl overflow-hidden ring-1 ring-white/15">
                <Image src={LOGO_URL} alt="Rubix Studios logo" className="h-full w-full object-cover" />
              </div>
              <div>
                <div className="font-display font-extrabold text-xl text-white">
                  Rubix<span className="text-[#FF0055]"> Studios</span>
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/40">
                  {t.brand.tagline}
                </div>
              </div>
            </div>
            <p className="mt-5 text-white/50 text-sm max-w-xs leading-relaxed">{t.brand.blurb}</p>
            <LanguageToggle className="mt-5" />
          </div>

          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-widest text-white/55 mb-4">{t.footer.navTitle}</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white/70 hover:text-[#FF0055] transition-colors text-sm">{t.nav[l.key]}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-widest text-white/55 mb-4">{t.footer.reachTitle}</h4>
            <div className="flex items-start gap-3 text-sm text-white/70">
              <Clock size={18} className="text-[#00C2A8] shrink-0 mt-0.5" />
              <div>
                <div>{t.footer.days}</div>
                <div className="font-mono-tech text-white">{t.footer.hours}</div>
              </div>
            </div>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-4 flex items-center gap-3 text-sm text-white/70 hover:text-[#FF0055] transition-colors">
              <Mail size={18} className="text-[#FF0055] shrink-0" />
              <span className="font-mono-tech">{CONTACT_EMAIL}</span>
            </a>
          </div>

          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-widest text-white/55 mb-4">{t.footer.followTitle}</h4>
            <div className="flex items-center gap-3">
              {[
                { icon: Linkedin, href: LINKEDIN_URL, label: 'LinkedIn', external: true },
                { icon: Mail, href: `mailto:${CONTACT_EMAIL}`, label: 'E-mail', external: false },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    aria-label={s.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl card-dark text-white/70 hover:text-white hover:bg-[#FF0055] hover:border-transparent transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
            <a href="/#contact" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FF0055] px-5 py-3 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink">
              {t.footer.cta}
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-tech text-xs text-white/55">
            <span>© {new Date().getFullYear()} Rubix Studios</span>
            <a href="/algemene-voorwaarden" className="hover:text-[#FF0055] transition-colors flex items-center gap-1">
              <FileText size={12} /> {t.footer.terms}
            </a>
            <a href="/privacybeleid" className="hover:text-[#FF0055] transition-colors flex items-center gap-1">
              <FileText size={12} /> {t.footer.privacy}
            </a>
          </div>
          <a href="#top" className="inline-flex items-center gap-2 font-mono-tech text-xs text-white/60 hover:text-white transition-colors">
            {t.footer.toTop} <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
