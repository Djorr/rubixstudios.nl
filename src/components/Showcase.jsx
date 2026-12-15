import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Images, ArrowUpRight, ArrowRight, Check, Gamepad2, MessageSquareCode, Globe, Zap } from 'lucide-react';

import ProjectModal from '@/components/ProjectModal';
import SpotlightCard from '@/components/SpotlightCard';
import Tilt from '@/components/Tilt';
import { useI18n } from '@/lib/i18n';
import { BY_COMMITS, LANDING_KEYS, PROJECTS, WORK_FILTERS, pick } from '@/lib/work';
import { cn } from '@/lib/utils';

const CATEGORY_ICON = { minecraft: Gamepad2, discord: MessageSquareCode, web: Globe, software: Zap };

function FeaturedCase({ project, onOpen, flip }) {
  const { lang, t } = useI18n();
  const [hero, ...rest] = project.images;
  const tiles = rest.slice(0, 4);
  const highlights = pick(project.highlights, lang).slice(0, 4);

  return (
    <motion.article
      initial={{ opacity: 0, y: 34, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <SpotlightCard color={project.color} className="relative card-dark shine-sweep rounded-3xl p-4 sm:p-6 lg:p-8 hover:border-white/20 transition-colors">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full blur-[100px] opacity-30" style={{ background: project.color }} aria-hidden="true" />
      <div className={cn('relative grid lg:grid-cols-[1fr_1.15fr] gap-6 lg:gap-10', flip && 'lg:[&>*:first-child]:order-2')}>
        <div className="flex flex-col">
          <span
            className="self-start inline-flex rounded-full px-3 py-1 font-mono-tech text-[11px] uppercase tracking-widest font-bold"
            style={{ background: `${project.color}22`, color: project.color }}
          >
            {pick(project.tag, lang)}
          </span>
          <h3 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl text-white leading-tight">{pick(project.title, lang)}</h3>
          <p className="mt-3 text-white/70 leading-relaxed">{pick(project.summary, lang)}</p>

          <ul className="mt-5 space-y-2">
            {highlights.map((h) => (
              <li key={h} className="flex gap-2.5 text-sm text-white/75 leading-snug">
                <Check size={16} className="shrink-0 mt-0.5" style={{ color: project.color }} /> {h}
              </li>
            ))}
          </ul>

          <dl className="mt-6 grid grid-cols-3 gap-2">
            {project.stats.map((s) => (
              <div key={s.value} className="rounded-xl bg-white/5 p-3">
                <dd className="font-display font-extrabold text-xl sm:text-2xl" style={{ color: project.color }}>{s.value}</dd>
                <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-white/55 leading-tight">{pick(s.label, lang)}</dt>
              </div>
            ))}
          </dl>

          <button
            type="button"
            onClick={() => onOpen(project, 0)}
            className="mt-6 lg:mt-auto lg:pt-6 self-start inline-flex items-center gap-2 font-mono-tech text-sm font-bold hover:underline underline-offset-4"
            style={{ color: project.color }}
          >
            <Images size={16} aria-hidden="true" /> {t.showcase.viewAll(project.images.length)} <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-4 grid-rows-[auto_auto] gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => onOpen(project, 0)}
            className="group col-span-4 relative aspect-[16/10] overflow-hidden rounded-2xl bg-black"
          >
            <img src={hero.src} alt={pick(hero.cap, lang)} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <span className="absolute left-3 bottom-3 rounded-md bg-black/60 backdrop-blur px-2 py-1 font-mono-tech text-[11px] text-white">{pick(hero.cap, lang)}</span>
          </button>
          {tiles.map((im, i) => {
            const isLast = i === tiles.length - 1;
            const more = project.images.length - 1 - tiles.length;
            return (
              <button
                key={im.src}
                type="button"
                onClick={() => onOpen(project, i + 1)}
                className="group relative aspect-square overflow-hidden rounded-xl bg-black"
                aria-label={pick(im.cap, lang)}
              >
                <img src={im.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                {isLast && more > 0 && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/60 font-display font-extrabold text-xl sm:text-2xl text-white">
                    +{more}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      </SpotlightCard>
    </motion.article>
  );
}

function ProjectCard({ project, onOpen, i }) {
  const { lang, t } = useI18n();
  const cover = project.images[0];
  const Icon = CATEGORY_ICON[project.category] || Images;
  return (
    <Tilt max={6} className="h-full">
      <motion.div
        initial={{ opacity: 0, y: 28, rotateX: 8 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, delay: (i % 3) * 0.07, ease: 'easeOut' }}
        className="h-full"
      >
        <SpotlightCard
          color={project.color}
          className="h-full card-dark shine-sweep rounded-3xl hover:-translate-y-1.5 hover:border-white/25 transition-[transform,border-color,box-shadow] duration-300 hover:shadow-2xl"
          style={{ boxShadow: '0 10px 34px -18px rgba(0,0,0,0.75)' }}
        >
          <button
            type="button"
            onClick={() => onOpen(project, 0)}
            className="group h-full w-full text-left flex flex-col focus-ring-inset"
          >
      <div className="relative aspect-[16/10] overflow-hidden bg-black">
        {cover ? (
          <>
            <img src={cover.src} alt={pick(cover.cap, lang)} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-black/65 backdrop-blur px-2 py-1 font-mono-tech text-[11px] text-white" aria-label={t.showcase.imageCount(project.images.length)}>
              <Images size={12} aria-hidden="true" /> {project.images.length}
            </span>
          </>
        ) : (
          <div
            className="h-full w-full flex items-center justify-center"
            style={{ background: `radial-gradient(circle at 30% 20%, ${project.color}55, transparent 60%), linear-gradient(135deg, ${project.color}22, #0B0B14)` }}
          >
            <Icon size={56} style={{ color: project.color }} className="transition-transform duration-500 group-hover:scale-110" />
          </div>
        )}
      </div>
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest font-bold min-w-0 truncate" style={{ color: project.color }}>{pick(project.tag, lang)}</span>
          <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] text-white/55 shrink-0">
            {project.url && (
              <span className="inline-flex items-center gap-1 text-[#32CD32]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#32CD32]" /> Live
              </span>
            )}
            {project.period}
          </span>
        </div>
        <h3 className="mt-2 font-display font-bold text-xl text-white">{pick(project.title, lang)}</h3>
        <p className="mt-1.5 text-sm text-white/60 leading-relaxed line-clamp-3 flex-1">{pick(project.summary, lang)}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-white/80 group-hover:text-white transition-colors">
          {t.showcase.open} <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </div>
          </button>
        </SpotlightCard>
      </motion.div>
    </Tilt>
  );
}

export default function Showcase({ full = false }) {
  const { lang, t } = useI18n();
  const s = t.showcase;
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);

  const onOpen = (project, index) => setOpen({ project, index });
  // The landing page shows nine blocks; /work shows the big case studies plus everything else.
  const featured = full ? BY_COMMITS.filter((p) => p.featured) : [];
  const others = full
    ? BY_COMMITS.filter((p) => !p.featured && (filter === 'all' || p.category === filter))
    : LANDING_KEYS.map((key) => PROJECTS.find((p) => p.key === key)).filter(Boolean);
  const totalImages = PROJECTS.reduce((n, p) => n + p.images.length, 0);
  const Heading = full ? 'h1' : 'h2';

  return (
    <section id="portfolio" className={cn('relative scroll-mt-20', full ? 'pt-24 sm:pt-32 pb-16 sm:pb-32' : 'py-14 sm:py-24 lg:py-32')}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-3xl mb-10 sm:mb-14"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FFD600]">{s.eyebrow}</span>
          <Heading className="mt-3 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05]">
            {full ? s.allTitleBefore : s.titleBefore}
            <span className="text-gradient-rubix">{full ? s.allTitleGradient : s.titleGradient}</span>
          </Heading>
          <p className="mt-5 text-white/60 text-lg">{s.lead(PROJECTS.length, totalImages)}</p>
        </motion.div>

        {full && (
          <div className="space-y-6 mb-16">
            {featured.map((p, i) => (
              <FeaturedCase key={p.key} project={p} onOpen={onOpen} flip={i % 2 === 1} />
            ))}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">{full ? s.allMoreTitle : s.moreTitle}</h2>
          {full && (
            <div role="group" aria-label={s.filterLabel} className="flex gap-2 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 [scrollbar-width:thin]">
              {WORK_FILTERS.map((f) => (
                <button
                  key={f.key}
                  aria-pressed={filter === f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    'shrink-0 rounded-full px-4 py-2 font-mono-tech text-xs font-bold border transition-colors',
                    filter === f.key ? 'bg-white border-white text-[#07070D]' : 'bg-white/5 text-white/70 border-white/10 hover:text-white hover:border-white/25'
                  )}
                >
                  {pick(f.label, lang)}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {others.map((p, i) => (
            <ProjectCard key={p.key} project={p} onOpen={onOpen} i={i} />
          ))}
        </div>

        {!full && (
          <div className="mt-10 flex justify-center">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-4 font-mono-tech text-sm font-bold text-white hover:bg-white/10 transition-colors"
            >
              {s.viewAllWork(PROJECTS.length)} <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>

      {open && <ProjectModal project={open.project} startIndex={open.index} onClose={() => setOpen(null)} />}
    </section>
  );
}
