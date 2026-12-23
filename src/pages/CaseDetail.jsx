import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Images,
  Layers,
  PhoneCall,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import Seo from '@/components/Seo';
import RubixNav from '@/components/RubixNav';
import AmbientStage3D from '@/components/three/AmbientStage3D';
import ProjectModal from '@/components/ProjectModal';
import Footer from '@/components/Footer';
import { Image } from '@/components/ui/image';
import { getCaseStudy } from '@/lib/caseStudies';
import { useI18n } from '@/lib/i18n';
import { PROJECTS, pick } from '@/lib/work';

const STORY_META = {
  nl: {
    eyebrow: '// HET VERHAAL ACHTER HET PROJECT',
    title: 'Van vraagstuk naar werkend resultaat.',
    cards: [
      { key: 'who', num: '01', label: 'Wie ze zijn', icon: Users },
      { key: 'challenge', num: '02', label: 'Waar ze tegenaan liepen', icon: AlertTriangle },
      { key: 'approach', num: '03', label: 'Wat wij hebben gebouwd', icon: Layers },
      { key: 'outcome', num: '04', label: 'Wat het heeft opgeleverd', icon: TrendingUp },
    ],
    deepDiveEyebrow: '// IN DE PRAKTIJK',
    deepDiveTitle: 'Uitgelicht uit het project',
    bottomCtaBadge: 'Ook zoiets laten bouwen?',
    bottomCtaTitle: 'Laat je nummer achter, dan sparren we direct.',
    bottomCtaBody: 'Geen lange trajecten of onduidelijke offertes — we bellen je gewoon even op en kijken direct wat we voor jouw situatie kunnen bouwen.',
    bottomCtaBtn: 'Bel mij terug',
  },
  en: {
    eyebrow: '// THE STORY BEHIND THE BUILD',
    title: 'From bottleneck to live product.',
    cards: [
      { key: 'who', num: '01', label: 'Who they are', icon: Users },
      { key: 'challenge', num: '02', label: 'What held them back', icon: AlertTriangle },
      { key: 'approach', num: '03', label: 'What we built', icon: Layers },
      { key: 'outcome', num: '04', label: 'What it achieved', icon: TrendingUp },
    ],
    deepDiveEyebrow: '// INSIDE THE BUILD',
    deepDiveTitle: 'Key screens & capabilities',
    bottomCtaBadge: 'Want something like this?',
    bottomCtaTitle: 'Leave your number and let’s talk directly.',
    bottomCtaBody: 'No bloated processes or vague quotes — we simply give you a call and map out what we can build for you.',
    bottomCtaBtn: 'Call me back',
  },
};

/**
 * Full case-study landing page (/werk/:slug):
 * Tells the complete story (who they are, challenge, what we built, outcome),
 * pairs key screens with concrete capabilities, shows the tech stack & full gallery,
 * and ends with a direct Rubix callback CTA.
 */
export default function CaseDetail() {
  const { slug } = useParams();
  const { lang, t } = useI18n();
  const ui = t.casePage;
  const meta = STORY_META[lang] || STORY_META.nl;
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const project = PROJECTS.find((p) => p.key === slug);
  if (!project) return <Navigate to="/work" replace />;

  const title = pick(project.title, lang);
  const tag = pick(project.tag, lang);
  const summary = pick(project.summary, lang);
  const highlights = pick(project.highlights, lang) || [];
  const story = getCaseStudy(project, lang);
  const more = PROJECTS.filter((p) => p.key !== project.key && p.images?.length > 0).slice(0, 3);

  // Pick up to 2 additional showcase screens for alternating editorial deep-dive blocks
  const spotlightScreens = (project.images || []).slice(1, 3);

  return (
    <div className="relative min-h-screen bg-ink text-white overflow-x-clip">
      <Seo title={`${title} | Rubix Studios`} description={summary} path={`/werk/${project.key}`} />
      <AmbientStage3D />
      <RubixNav />

      <main id="main" className="relative z-10">
        {/* 1. Editorial Hero */}
        <section className="relative pt-28 sm:pt-36 pb-12 sm:pb-20">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[420px] -z-10 opacity-30"
            style={{
              background: `radial-gradient(ellipse 65% 55% at 50% 0%, ${project.color}55, transparent 72%)`,
            }}
            aria-hidden="true"
          />

          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 font-mono-tech text-xs text-white/55 hover:text-white transition-colors"
            >
              <ArrowLeft size={14} aria-hidden="true" /> {ui.backToWork}
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span
                className="inline-flex rounded-full px-3 py-1 font-mono-tech text-[11px] uppercase tracking-widest font-bold"
                style={{ backgroundColor: `${project.color}22`, color: project.color }}
              >
                {tag}
              </span>
              <span className="font-mono-tech text-xs text-white/50">{project.period}</span>
              {project.commits && (
                <span className="font-mono-tech text-xs text-white/50">
                  · {project.commits} {ui.commitsLabel}
                </span>
              )}
              {project.images?.length > 0 && (
                <span className="font-mono-tech text-xs text-white/50">
                  · {project.images.length} {ui.screensLabel}
                </span>
              )}
            </div>

            <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-white leading-[1.06] tracking-tight">
                  {title}
                </h1>
                <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed">{summary}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 self-start lg:self-end shrink-0">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 font-mono-tech text-xs font-bold text-white hover:bg-white hover:text-[#07070D] transition-colors"
                  >
                    {ui.liveLink} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
                <a
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF0055] px-5 py-3 font-mono-tech text-xs font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
                >
                  <PhoneCall size={14} aria-hidden="true" /> {meta.bottomCtaBtn}
                </a>
              </div>
            </div>

            {/* Project Stats strip (if defined) */}
            {Array.isArray(project.stats) && project.stats.length > 0 && (
              <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl">
                {project.stats.map((st) => (
                  <div
                    key={st.value}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
                  >
                    <dd className="font-display text-2xl sm:text-3xl font-extrabold text-white">{st.value}</dd>
                    <dt className="mt-1 font-mono-tech text-[11px] uppercase tracking-wider text-white/50">
                      {pick(st.label, lang)}
                    </dt>
                  </div>
                ))}
              </dl>
            )}

            {/* Hero screenshot */}
            {project.images?.[0] && (
              <button
                type="button"
                onClick={() => setLightboxIdx(0)}
                className="group relative mt-8 sm:mt-10 block w-full overflow-hidden rounded-3xl card-dark metal-rim aspect-[16/9] bg-black focus-ring"
              >
                <Image
                  src={project.images[0].src}
                  alt={pick(project.images[0].cap, lang)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute left-4 bottom-4 rounded-lg bg-black/75 backdrop-blur px-3.5 py-1.5 font-mono-tech text-xs text-white">
                  {pick(project.images[0].cap, lang)}
                </span>
              </button>
            )}
          </div>
        </section>

        {/* 2. The 4-Part Case Story (Who / Challenge / Approach / Outcome) */}
        <section className="relative py-14 sm:py-20 border-t border-white/[0.06]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em]" style={{ color: project.color }}>
                {meta.eyebrow}
              </span>
              <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-white leading-tight tracking-tight">
                {meta.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {meta.cards.map((card, i) => {
                const Icon = card.icon;
                const isOutcome = card.key === 'outcome';
                return (
                  <motion.article
                    key={card.key}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.45, delay: i * 0.06 }}
                    className="rounded-3xl card-dark metal-rim p-6 sm:p-8 flex flex-col"
                    style={isOutcome ? { borderColor: `${project.color}55` } : undefined}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-tech text-[11px] uppercase tracking-[0.16em] font-bold"
                        style={{
                          borderColor: `${project.color}44`,
                          backgroundColor: `${project.color}14`,
                          color: project.color,
                        }}
                      >
                        <Icon size={13} aria-hidden="true" />
                        <span>{card.num} · {card.label}</span>
                      </span>
                    </div>
                    <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
                      {story[card.key]}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Alternating Editorial Deep-Dive Screens (story + visual side-by-side) */}
        {spotlightScreens.length > 0 && (
          <section className="relative py-14 sm:py-20 border-t border-white/[0.06]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="max-w-2xl mb-10">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">
                  {meta.deepDiveEyebrow}
                </span>
                <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-white leading-tight tracking-tight">
                  {meta.deepDiveTitle}
                </h2>
              </div>

              <div className="space-y-8 sm:space-y-12">
                {spotlightScreens.map((screen, idx) => {
                  const realIdx = idx + 1;
                  const reversed = idx % 2 === 1;
                  const sliceStart = idx * 3;
                  const chunkHighlights = highlights.slice(sliceStart, sliceStart + 3);
                  return (
                    <div
                      key={screen.src}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(realIdx)}
                        className={`group lg:col-span-7 overflow-hidden rounded-3xl card-dark metal-rim aspect-[16/10] bg-black focus-ring ${
                          reversed ? 'lg:order-2' : ''
                        }`}
                      >
                        <Image
                          src={screen.src}
                          alt={pick(screen.cap, lang)}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </button>

                      <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                        <span
                          className="font-mono-tech text-[11px] uppercase tracking-[0.18em] font-bold"
                          style={{ color: project.color }}
                        >
                          0{idx + 1} · {tag}
                        </span>
                        <h3 className="mt-2.5 font-display font-bold text-2xl sm:text-3xl text-white leading-snug">
                          {pick(screen.cap, lang)}
                        </h3>
                        {chunkHighlights.length > 0 && (
                          <ul className="mt-5 space-y-3">
                            {chunkHighlights.map((item) => (
                              <li key={item} className="flex items-start gap-2.5 text-sm text-white/75 leading-relaxed">
                                <Check size={16} className="mt-0.5 shrink-0" style={{ color: project.color }} aria-hidden="true" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* 4. Full Capabilities & Tech Stack */}
        <section className="relative py-12 sm:py-16 border-t border-white/[0.06]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-6">
            {highlights.length > 0 && (
              <div className="rounded-3xl card-dark metal-rim p-6 sm:p-8">
                <h2 className="font-display font-bold text-2xl text-white">{ui.highlightsTitle}</h2>
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-white/75 leading-relaxed">
                      <Check size={16} className="mt-0.5 shrink-0" style={{ color: project.color }} aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-3xl card-dark metal-rim p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <h2 className="font-display font-bold text-2xl text-white">{ui.stackTitle}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {(project.stack || []).map((tech) => (
                    <li
                      key={tech}
                      className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono-tech text-xs text-white/80"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-white/10">
                <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] font-bold text-[#00C2A8]">
                  <Sparkles size={12} aria-hidden="true" />
                  <span>{meta.bottomCtaBadge}</span>
                </div>
                <h3 className="mt-2 font-display font-bold text-lg text-white">{meta.bottomCtaTitle}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-white/60 leading-relaxed">{meta.bottomCtaBody}</p>
                <a
                  href="/#contact"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF0055] px-5 py-3 font-mono-tech text-xs font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
                >
                  <PhoneCall size={14} aria-hidden="true" /> {meta.bottomCtaBtn} <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Complete Screen Gallery */}
        {project.images?.length > 1 && (
          <section className="relative py-12 sm:py-16 border-t border-white/[0.06]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-white flex items-center gap-2.5">
                  <Images size={22} style={{ color: project.color }} aria-hidden="true" />
                  {ui.galleryTitle}
                </h2>
                <span className="font-mono-tech text-xs text-white/45">{ui.clickZoom}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.images.map((im, idx) => (
                  <button
                    key={im.src}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group card-dark rounded-2xl overflow-hidden text-left hover:border-white/25 transition-all focus-ring"
                  >
                    <div className="aspect-[16/10] bg-black overflow-hidden">
                      <Image
                        src={im.src}
                        alt={pick(im.cap, lang)}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3.5 text-xs text-white/65 leading-snug">{pick(im.cap, lang)}</div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 6. More projects */}
        <section className="relative py-12 sm:py-20 border-t border-white/[0.06]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white mb-6">{ui.moreProjects}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {more.map((p) => (
                <Link
                  key={p.key}
                  to={`/werk/${p.key}`}
                  className="group card-dark rounded-2xl overflow-hidden hover:border-white/25 transition-all"
                >
                  <div className="aspect-[16/10] bg-black overflow-hidden">
                    <Image
                      src={p.images[0].src}
                      alt={pick(p.title, lang)}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-display font-bold text-base text-white truncate">{pick(p.title, lang)}</div>
                      <div className="font-mono-tech text-[10px] text-white/50 truncate">{pick(p.tag, lang)}</div>
                    </div>
                    <ArrowUpRight size={15} className="text-white/40 group-hover:text-white shrink-0" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      {lightboxIdx !== null && (
        <ProjectModal project={project} startIndex={lightboxIdx} onClose={() => setLightboxIdx(null)} />
      )}
    </div>
  );
}
