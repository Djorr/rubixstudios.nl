import { motion } from 'framer-motion';
import { Github, Linkedin, ArrowUpRight, Quote } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { useT } from '@/lib/i18n';
import { FOUNDER } from '@/lib/site';

/** The studio and its founder: who started it, and a word from one of the developers. */
export default function Founder() {
  const t = useT();
  const f = t.founder;

  return (
    <section id="founder" className="relative py-24 sm:py-32 bg-[#0A0A12] border-y border-white/5 overflow-hidden scroll-mt-20">
      <div className="absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-[#1E90FF]/10 blur-[140px]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl mb-12">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#1E90FF]">{f.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05]">
            {f.titleBefore}
            <span className="text-gradient-rubix">{f.titleGradient}</span>
          </h2>
          {f.bio.map((para) => (
            <p key={para.slice(0, 24)} className="mt-5 text-white/65 text-lg leading-relaxed">{para}</p>
          ))}
        </div>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#FF0055] via-[#FFD600] to-[#1E90FF] opacity-60 blur-xl" aria-hidden="true" />
            <div className="relative rounded-[2rem] p-[2px] bg-gradient-to-br from-[#FF0055] via-[#FFD600] to-[#1E90FF]">
              <div className="rounded-[calc(2rem-2px)] bg-[#0C0C16] p-6">
                <div className="aspect-square rounded-2xl overflow-hidden bg-white/5">
                  {FOUNDER.video ? (
                    <video
                      src={FOUNDER.video}
                      poster={FOUNDER.avatar}
                      controls
                      playsInline
                      preload="none"
                      className="h-full w-full object-cover"
                      aria-label={f.videoLabel}
                    />
                  ) : (
                    <Image src={FOUNDER.avatar} alt={`${FOUNDER.realName}, ${f.role}`} className="h-full w-full object-cover" />
                  )}
                </div>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-display font-extrabold text-2xl text-white">{FOUNDER.realName}</div>
                    <div className="font-mono-tech text-xs text-white/55">{f.knownAs}</div>
                    <div className="font-mono-tech text-xs uppercase tracking-wider text-[#FF4D85]">{f.role}</div>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={FOUNDER.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={f.linkedin}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-[#0A66C2] hover:border-transparent transition-colors"
                    >
                      <Linkedin size={20} aria-hidden="true" />
                    </a>
                    <a
                      href={FOUNDER.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={f.github}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white hover:text-[#07070D] transition-colors"
                    >
                      <Github size={20} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <figure>
              <div className="flex items-center gap-3">
                <Quote size={28} className="text-[#FFD600]" aria-hidden="true" />
                <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-white/55">{f.quoteLabel}</span>
              </div>
              <blockquote className="mt-5 space-y-4">
                {f.quote.map((line, i) => (
                  <p
                    key={line.slice(0, 24)}
                    className={
                      i === 0 || i === f.quote.length - 1
                        ? 'font-display font-extrabold text-2xl sm:text-3xl text-white leading-snug'
                        : 'text-lg text-white/70 leading-relaxed'
                    }
                  >
                    {line}
                  </p>
                ))}
              </blockquote>
              <figcaption className="mt-5 font-mono-tech text-xs uppercase tracking-wider text-white/55">{f.quoteBy}</figcaption>
            </figure>

            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {f.facts.map((fact) => (
                <div key={fact.label} className="card-dark rounded-2xl p-4">
                  <dd className="font-display font-extrabold text-2xl sm:text-3xl text-white">{fact.value}</dd>
                  <dt className="mt-1 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-white/55">{fact.label}</dt>
                </div>
              ))}
            </dl>
            <p className="mt-3 font-mono-tech text-[11px] text-white/55">{f.factsNote}</p>

            <div className="mt-8 font-mono-tech text-[10px] uppercase tracking-widest text-white/55">{f.languagesTitle}</div>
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

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={FOUNDER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0A66C2] px-5 py-3 font-mono-tech text-sm font-bold text-white hover:bg-[#0b74dd] transition-colors"
              >
                <Linkedin size={16} aria-hidden="true" /> {f.linkedin} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={FOUNDER.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-mono-tech text-sm font-bold text-white hover:bg-white/10 transition-colors"
              >
                <Github size={16} aria-hidden="true" /> {f.github} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
