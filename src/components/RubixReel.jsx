import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import ProjectModal from '@/components/ProjectModal';
import { useI18n } from '@/lib/i18n';
import { PROJECTS, pick } from '@/lib/work';

const ROW_ONE_KEYS = ['sharkvisuals85mm', 'mreinstein', 'bouwplanner', 'daybreak', 'leadstorm'];
const ROW_TWO_KEYS = ['crashville', 'iumo', 'rebuild', 'drivin2solutions', 'bioverse'];

function selectProjects(keys) {
  return keys
    .map((k) => PROJECTS.find((p) => p.key === k))
    .filter((p) => p && p.images && p.images.length > 0);
}

/**
 * Scroll-driven counter-moving portfolio showreel:
 * Two rows of real Rubix Studios builds glide smoothly in opposite directions as you scroll.
 * Click any screen to inspect the full case in ProjectModal.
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

  const row1X = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [30, -220]);
  const row2X = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-200, 50]);

  const row1 = selectProjects(ROW_ONE_KEYS);
  const row2 = selectProjects(ROW_TWO_KEYS);

  const renderCard = (project) => (
    <button
      key={project.key}
      type="button"
      onClick={() => setSelected(project)}
      className="group relative w-[290px] sm:w-[370px] shrink-0 text-left rounded-2xl card-dark metal-rim overflow-hidden transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-white/25 focus-ring"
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
    <section ref={sectionRef} className="relative py-24 sm:py-32 overflow-hidden border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">
            {r.eyebrow}
          </span>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl text-white leading-[1.06] tracking-tight">
            {r.titleBefore}
            <span className="text-white/45">{r.titleMuted}</span>
          </h2>
        </div>
        <p className="font-mono-tech text-xs text-white/45">{r.hint}</p>
      </div>

      {/* Counter-scrolling filmstrips with soft edge fade masks */}
      <div
        className="space-y-4 sm:space-y-5"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
        }}
      >
        <motion.div style={{ x: row1X }} className="flex gap-4 sm:gap-5 pl-6 will-change-transform">
          {row1.map(renderCard)}
        </motion.div>
        <motion.div style={{ x: row2X }} className="flex gap-4 sm:gap-5 pl-6 will-change-transform">
          {row2.map(renderCard)}
        </motion.div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
