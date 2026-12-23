import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Github, Globe, Linkedin, ArrowUpRight, Quote, Sparkles } from 'lucide-react';
import { Image } from '@/components/ui/image';
import ScrollRevealText from '@/components/ScrollRevealText';
import SpotlightCard from '@/components/SpotlightCard';
import Tilt from '@/components/Tilt';
import FounderModal from '@/components/FounderModal';
import { useT } from '@/lib/i18n';
import { FOUNDERS, GITHUB_URL, LINKEDIN_URL } from '@/lib/site';

/** The studio and its three founders: La-Shawn, Thomas Berrens and Jaimy Putter. */
export default function Founder() {
  const t = useT();
  const f = t.founder;
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const [selectedKey, setSelectedKey] = useState(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const orbY1 = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : -70, reduced ? 0 : 70]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 70, reduced ? 0 : -70]);

  return (
    <section ref={sectionRef} id="founder" className="relative py-14 sm:py-24 lg:py-32 bg-[#080910] border-b border-dashed border-white/[0.08] overflow-hidden scroll-mt-20">
      <motion.div style={{ y: orbY1 }} className="pointer-events-none absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full bg-[#1E90FF]/8 blur-[150px]" aria-hidden="true" />
      <motion.div style={{ y: orbY2 }} className="pointer-events-none absolute -left-40 bottom-10 h-[26rem] w-[26rem] rounded-full bg-[#FF0055]/7 blur-[150px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-10 sm:mb-16">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">{f.eyebrow}</span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-5xl lg:text-[3.25rem] text-white leading-[1.08] tracking-tight">
            {f.titleBefore}
            <span className="text-white/40">{f.titleGradient}</span>
          </h2>
          {f.bio[0] && (
            <ScrollRevealText
              as="p"
              text={f.bio[0]}
              className="mt-6 text-lg sm:text-xl text-white/85 leading-relaxed font-display font-normal"
            />
          )}
          {f.bio.slice(1).map((para) => (
            <p key={para.slice(0, 24)} className="mt-4 text-white/55 text-base leading-relaxed">{para}</p>
          ))}
        </div>

        {/* Three interactive founder cards — calm matte glass with subtle accent hairline */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {FOUNDERS.map((person, idx) => {
            const copy = f.members[person.key];
            return (
              <Tilt key={person.key} max={3} className="h-full">
                <motion.article
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  onClick={() => setSelectedKey(person.key)}
                  className="relative group flex flex-col h-full cursor-pointer"
                >
                  <div className="relative flex flex-col flex-1 rounded-[1.75rem] transition-transform duration-300 group-hover:-translate-y-1">
                    <SpotlightCard
                      color={person.accent}
                      className="flex flex-col flex-1 rounded-[1.75rem] bg-[#0D0E17]/95 p-5 sm:p-6 metal-rim hover:border-white/20 transition-colors"
                    >
                      {/* Clickable portrait with hover spotlight badge */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedKey(person.key);
                        }}
                        aria-label={`${f.modalAboutTitle} ${person.realName}`}
                        className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white/5 ring-1 ring-white/10 text-left focus-ring"
                      >
                        <Image
                          src={person.avatar}
                          alt={`${person.realName}, ${copy.role}`}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                        <span
                          className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/65 backdrop-blur-md px-3 py-1 font-mono-tech text-[11px] font-bold text-white transition-transform duration-300 group-hover:translate-x-0.5"
                        >
                          <Sparkles size={12} style={{ color: person.accent }} aria-hidden="true" />
                          {f.cardHint}
                        </span>
                      </button>

                      <div className="mt-5 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-display font-extrabold text-2xl text-white leading-tight">{person.realName}</h3>
                          {copy.knownAs && (
                            <div className="mt-0.5 font-mono-tech text-xs text-white/50">{copy.knownAs}</div>
                          )}
                          <div
                            className="mt-1 font-mono-tech text-[11px] uppercase tracking-wider font-bold"
                            style={{ color: person.accent }}
                          >
                            {copy.role}
                          </div>
                        </div>

                        <div className="flex shrink-0 gap-1.5" onClick={(e) => e.stopPropagation()}>
                          {person.linkedin && (
                            <a
                              href={person.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${person.realName} (${f.linkedin})`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-[#0A66C2] hover:border-transparent transition-colors"
                            >
                              <Linkedin size={16} aria-hidden="true" />
                            </a>
                          )}
                          {person.github && (
                            <a
                              href={person.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${person.realName} (${f.github})`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white hover:text-[#07070D] transition-colors"
                            >
                              <Github size={16} aria-hidden="true" />
                            </a>
                          )}
                          {person.website && (
                            <a
                              href={person.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${person.realName} (${f.website})`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-[#FFD600] hover:text-[#07070D] hover:border-transparent transition-colors"
                            >
                              <Globe size={16} aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>

                      <p className="mt-4 text-sm text-white/65 leading-relaxed flex-1">{copy.bio}</p>

                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {copy.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-lg border px-2.5 py-1 font-mono-tech text-[11px]"
                            style={
                              tag === 'GTM'
                                ? { borderColor: `${person.accent}77`, background: `${person.accent}1f`, color: '#FFFFFF', fontWeight: 700 }
                                : { borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.75)' }
                            }
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  </div>
                </motion.article>
              </Tilt>
            );
          })}
        </div>

        {/* Studio philosophy + metrics */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6 }}
          className="mt-14 grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-start card-dark rounded-3xl p-6 sm:p-8 lg:p-10"
        >
          <div>
            <figure>
              <div className="flex items-center gap-3">
                <Quote size={26} className="text-[#FFD600]" aria-hidden="true" />
                <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-white/55">{f.quoteLabel}</span>
              </div>
              <blockquote className="mt-5 space-y-4">
                {f.quote.map((line, i) => (
                  <p
                    key={line.slice(0, 24)}
                    className={
                      i === 0 || i === f.quote.length - 1
                        ? 'font-display font-extrabold text-2xl sm:text-3xl text-white leading-snug'
                        : 'text-base sm:text-lg text-white/70 leading-relaxed'
                    }
                  >
                    {line}
                  </p>
                ))}
              </blockquote>
              <figcaption className="mt-5 font-mono-tech text-xs uppercase tracking-wider text-white/55">{f.quoteBy}</figcaption>
            </figure>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0A66C2] px-5 py-3 font-mono-tech text-sm font-bold text-white hover:bg-[#0b74dd] transition-colors"
              >
                <Linkedin size={16} aria-hidden="true" /> {f.studioLinkedin} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-mono-tech text-sm font-bold text-white hover:bg-white/10 transition-colors"
              >
                <Github size={16} aria-hidden="true" /> {f.github} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {f.facts.map((fact) => (
                <div key={fact.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <dd className="font-display font-extrabold text-2xl sm:text-3xl text-white">{fact.value}</dd>
                  <dt className="mt-1 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-white/55">{fact.label}</dt>
                </div>
              ))}
            </dl>
            <p className="mt-3 font-mono-tech text-[11px] text-white/55">{f.factsNote}</p>

            <div className="mt-7 font-mono-tech text-[10px] uppercase tracking-widest text-white/55">{f.languagesTitle}</div>
            <ul className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {f.languages.map((l) => (
                <li key={l.name} className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  <span className="font-mono-tech text-xs font-bold text-white">{l.name}</span>
                  <span className="font-mono-tech text-[11px] text-white/55">{f.repos(l.repos)}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-4 flex flex-wrap gap-2">
              {f.stack.map((s) => (
                <li key={s} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono-tech text-xs text-white/75">{s}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      <FounderModal
        activeKey={selectedKey}
        onSelect={setSelectedKey}
        onClose={() => setSelectedKey(null)}
      />
    </section>
  );
}
