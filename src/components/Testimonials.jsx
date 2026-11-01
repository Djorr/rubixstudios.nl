import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { TESTIMONIALS } from '@/lib/site';

/** Client reviews. Only entries marked `approved` (confirmed by that client) are shown. */
export default function Testimonials() {
  const { lang, t } = useI18n();
  const items = TESTIMONIALS.filter((r) => r.approved);
  if (!items.length) return null;

  return (
    <section id="reviews" className="relative py-24 sm:py-32 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl mb-12">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FFD600]">{t.reviews.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-white leading-[1.05]">
            {t.reviews.titleBefore}
            <span className="text-gradient-rubix">{t.reviews.titleGradient}</span>
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((r, i) => (
            <motion.figure
              key={r.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-dark rounded-3xl p-6 sm:p-7 flex flex-col hover:border-white/20 transition-colors duration-300"
            >
              <Quote size={26} className="text-[#FFD600]" aria-hidden="true" />
              <blockquote className="mt-4 text-white/80 leading-relaxed flex-1">{r.quote[lang] || r.quote.en}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {r.logo ? (
                  <img src={r.logo} alt="" width="44" height="44" loading="lazy" decoding="async" className="h-11 w-11 rounded-xl object-cover" />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 font-display font-extrabold text-white">
                    {r.name.slice(0, 1)}
                  </div>
                )}
                <div>
                  <div className="font-display font-bold text-white">{r.name}</div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-wider text-white/55">{r.role[lang] || r.role.en}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
