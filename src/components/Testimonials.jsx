import { motion, useReducedMotion } from 'framer-motion';
import { Quote } from 'lucide-react';
import SpotlightCard from '@/components/SpotlightCard';
import Tilt from '@/components/Tilt';
import { useI18n } from '@/lib/i18n';
import { TESTIMONIALS } from '@/lib/site';

const ACCENTS = ['#FF0055', '#1E90FF', '#FFD600'];

/** Client reviews. Only entries marked `approved` (confirmed by that client) are shown. */
export default function Testimonials() {
  const { lang, t } = useI18n();
  const reduced = useReducedMotion();
  const items = TESTIMONIALS.filter((r) => r.approved);
  if (!items.length) return null;

  return (
    <section id="reviews" className="relative py-14 sm:py-24 lg:py-32 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-8 sm:mb-12"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FFD600]">{t.reviews.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-white leading-[1.05]">
            {t.reviews.titleBefore}
            <span className="text-gradient-rubix">{t.reviews.titleGradient}</span>
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 [perspective:1000px]">
          {items.map((r, i) => {
            const accent = ACCENTS[i % ACCENTS.length];
            return (
              <motion.div
                key={r.key}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 30, rotateX: 10 }}
                whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.09 }}
                className="h-full"
              >
                <Tilt max={5} className="h-full">
                  <SpotlightCard
                    color={accent}
                    className="card-dark shine-sweep h-full rounded-3xl p-6 sm:p-7 hover:border-white/25 hover:-translate-y-1 transition-[transform,border-color] duration-300"
                  >
                    <figure className="flex flex-col h-full">
                      <Quote size={28} style={{ color: accent }} aria-hidden="true" />
                      <blockquote className="mt-4 text-white/85 leading-relaxed flex-1">{r.quote[lang] || r.quote.en}</blockquote>
                      <figcaption className="mt-6 flex items-center gap-3 pt-4 border-t border-white/10">
                        {r.logo ? (
                          <img src={r.logo} alt="" width="44" height="44" loading="lazy" decoding="async" className="h-11 w-11 rounded-xl object-cover ring-1 ring-white/15" />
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
                    </figure>
                  </SpotlightCard>
                </Tilt>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
