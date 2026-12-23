import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import ProjectModal from '@/components/ProjectModal';
import { useI18n } from '@/lib/i18n';
import { PROJECTS, pick } from '@/lib/work';

const ROW_ONE_KEYS = ['jentetheplug', 'sharkvisuals85mm', 'mreinstein', 'daybreak'];
const ROW_TWO_KEYS = ['crashville', 'leadstorm', 'iumo', 'rebuild', 'drivin2solutions'];

function selectProjects(keys) {
  return keys
    .map((k) => PROJECTS.find((p) => p.key === k))
    .filter((p) => p && p.images && p.images.length > 0);
}

/**
 * Scroll-driven portfolio showreel:
 * - Desktop (md+): two counter-scrolling horizontal filmstrips linked to vertical scroll.
 * - Mobile (< md): clean native horizontal touch-swipe snap carousel with zero clipped titles.
 */
export default function RubixReel() {
  const { lang, t } = useI18n();
  const r = t.reel;
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const [selected, setSelected] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const row1X = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-32, -290]);
  const row2X = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-300, -24]);

  const row1 = selectProjects(ROW_ONE_KEYS);
  const row2 = selectProjects(ROW_TWO_KEYS);
  const row1Loop = [...row1, ...row1];
  const row2Loop = [...row2, ...row2];
  const mobileCards = [...row1, ...row2];

  const renderCard = (project, keyPrefix) => (
    <button
      key={`${keyPrefix}-${project.key}`}
      type="button"
      onClick={() => setSelected(project)}
      className={
        keyPrefix === 'm'
          ? 'group relative w-[80vw] max-w-[305px] shrink-0 snap-start text-left rounded-2xl card-dark metal-rim overflow-hidden focus-ring'
          : 'group relative w-[330px] lg:w-[370px] shrink-0 text-left rounded-2xl card-dark metal-rim overflow-hidden transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-white/25 focus-ring'
      }
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A12]">
        <Image
          src={project.images[0].src}
          alt={pick(project.title, lang)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07070D]/80 via-transparent to-transparent" />
        <span
          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          aria-hidden="true"
        >
          <ArrowUpRight size={15} />
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
        <div className="min-w-0">
          <div className="font-display font-semibold text-sm text-white truncate">{pick(project.title, lang)}</div>
          <div className="font-mono-tech text-[11px] text-white/45 truncate">{pick(project.tag, lang)}</div>
        </div>
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: project.color || '#FF0055' }}
          aria-hidden="true"
        />
      </div>
    </button>
  );

  return (
    <section ref={sectionRef} className="relative py-14 sm:py-24 lg:py-32 overflow-hidden border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mb-7 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="max-w-2xl">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">
            {r.eyebrow}
          </span>
          <h2 className="mt-2.5 sm:mt-3 font-display font-bold text-3xl sm:text-5xl text-white leading-[1.08] tracking-tight">
            {r.titleBefore}
            <span className="text-white/45">{r.titleMuted}</span>
          </h2>
        </div>
        <p className="font-mono-tech text-xs text-white/45">{r.hint}</p>
      </div>

      {/* Mobile: clean touch-swipe snap carousel, allows smooth vertical page scrolling */}
      <div className="md:hidden flex gap-3.5 overflow-x-auto snap-x snap-proximity [touch-action:pan-x_pan-y] px-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {mobileCards.map((p) => renderCard(p, 'm'))}
      </div>

      {/* Desktop: counter-scrolling filmstrips wide enough for ultrawide monitors with zero side gaps */}
      <div
        className="hidden md:block space-y-5"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
        }}
      >
        <motion.div style={{ x: row1X }} className="flex gap-5 will-change-transform">
          {row1Loop.map((p, idx) => renderCard(p, `r1-${idx}`))}
        </motion.div>
        <motion.div style={{ x: row2X }} className="flex gap-5 will-change-transform">
          {row2Loop.map((p, idx) => renderCard(p, `r2-${idx}`))}
        </motion.div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
