import { Quote } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { PARTNERS } from '@/lib/site';
import { cn } from '@/lib/utils';

function PartnerLogo({ partner }) {
  const { lang } = useI18n();
  const review = partner.review?.[lang] || partner.review?.nl;
  const Tag = partner.url ? 'a' : 'div';

  return (
    <Tag
      {...(partner.url ? { href: partner.url, target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group/logo relative flex shrink-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-[border-color,background-color,transform] duration-300 hover:border-white/25 hover:bg-white/[0.07] hover:scale-[1.03]"
    >
      {partner.logo ? (
        <img
          src={partner.logo}
          alt={`${partner.name} logo`}
          width="56"
          height="56"
          loading="eager"
          decoding="async"
          className="h-14 w-14 rounded-xl object-cover grayscale opacity-70 transition duration-300 group-hover/logo:grayscale-0 group-hover/logo:opacity-100"
        />
      ) : (
        <div
          className="flex h-14 w-14 items-center justify-center rounded-xl font-display font-extrabold text-xl text-white/80 transition duration-300 group-hover/logo:text-white"
          style={{ background: `${partner.color}33` }}
        >
          {partner.name.slice(0, 1)}
        </div>
      )}
      <div className="min-w-0">
        <div className="font-display font-bold text-white whitespace-nowrap">{partner.name}</div>
        <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/55 whitespace-nowrap">{partner.tag[lang] || partner.tag.nl}</div>
        {review && (
          <p className="mt-1 max-w-[16rem] text-xs text-white/65 leading-snug line-clamp-2">
            <Quote size={10} className="inline -mt-1 mr-1 text-[#FFD600]" aria-hidden="true" />
            {review}
          </p>
        )}
      </div>
    </Tag>
  );
}

/** "Trusted by" strip: scrolls right-to-left, pauses on hover, each logo links to the partner. */
export default function Partners() {
  const { t } = useI18n();
  // Repeat the list so the track is always wider than the screen, then double it for a seamless loop.
  const base = PARTNERS.length < 6 ? [...PARTNERS, ...PARTNERS] : PARTNERS;
  const row = [...base, ...base];

  return (
    <section aria-label={t.partners.title} className="relative py-14 border-b border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#00C2A8]">{t.partners.eyebrow}</span>
          <h2 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl text-white">{t.partners.title}</h2>
        </div>
        <p className="hidden sm:block font-mono-tech text-xs text-white/55">{t.partners.hint}</p>
      </div>

      <div className="group relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <div className={cn('partners-track flex w-max gap-4 px-2', 'group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]')}>
          {row.map((p, i) => (
            <PartnerLogo key={`${p.key}-${i}`} partner={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
