import { Languages } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export default function LanguageToggle({ className }) {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.language.label}
      className={cn(
        'inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-0.5',
        className
      )}
    >
      <Languages size={14} className="ml-1.5 text-white/40" aria-hidden="true" />
      {['nl', 'en'].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={cn(
            'rounded-md px-2 py-1 font-mono-tech text-xs font-bold uppercase transition-colors',
            lang === code ? 'bg-[#FF0055] text-white' : 'text-white/50 hover:text-white hover:bg-white/10'
          )}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
