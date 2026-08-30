import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Globe,
  Zap,
  Gamepad2,
  Layers,
  BarChart3,
  MessageSquareCode,
  Blocks,
  ExternalLink,
} from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useT } from '@/lib/i18n';
import { FLAGSHIP_PROJECTS, PAST_WORK } from '@/lib/site';

const ICONS = {
  saas: Layers,
  web: Globe,
  game: Gamepad2,
  bot: MessageSquareCode,
  ai: Bot,
  stats: BarChart3,
  automation: Zap,
};

const CMS_ICON = {
  Website: Globe,
  'AI Agent': Bot,
  Automatisering: Zap,
  Game: Gamepad2,
  Applicatie: Layers,
};

/** Loose title match: lowercase, letters and digits only. */
const slug = (v) => String(v || '').toLowerCase().replace(/[^a-z0-9]/g, '');

/** Host + path, so http/https, www and a trailing slash all compare equal. */
const urlKey = (v) =>
  String(v || '')
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/+$/, '');

const CMS_COLOR = {
  Website: '#00C2A8',
  'AI Agent': '#FF0055',
  Automatisering: '#FFB400',
  Game: '#1E90FF',
  Applicatie: '#16A34A',
};

export default function Portfolio() {
  const t = useT();
  const [cmsItems, setCmsItems] = useState([]);

  useEffect(() => {
    base44.entities.Project.list('-created_date', 20)
      .then((data) => setCmsItems(Array.isArray(data) ? data : []))
      .catch(() => setCmsItems([]));
  }, []);

  const flagships = FLAGSHIP_PROJECTS.map((p) => {
    const copy = t.portfolio.projects[p.key];
    return {
      id: p.key,
      title: copy.title,
      description: copy.description,
      category: copy.category,
      status: t.portfolio.status[p.status],
      statusKey: p.status,
      url: p.url,
      year: p.year,
      builtBy: p.builtBy,
      color: p.color,
      Icon: ICONS[p.icon] || Blocks,
    };
  });

  // A flagship may also exist as a CMS entry, sometimes under an older name.
  // Show the curated card and drop the CMS copy rather than listing both.
  const covered = new Set();
  FLAGSHIP_PROJECTS.forEach((p) => {
    covered.add(slug(t.portfolio.projects[p.key].title));
    covered.add(urlKey(p.url));
    (p.aliases || []).forEach((a) => covered.add(slug(a)));
  });

  const fromCms = cmsItems
    .filter((p) => !covered.has(slug(p.title)) && !covered.has(urlKey(p.project_url)))
    .map((p, i) => ({
      id: p.id || `cms-${i}`,
      title: p.title,
      description: p.description,
      category: p.category || 'Website',
      status: null,
      statusKey: null,
      url: p.project_url,
      year: p.year,
      builtBy: null,
      color: p.color || CMS_COLOR[p.category] || '#FF0055',
      Icon: CMS_ICON[p.category] || Blocks,
    }));

  const projects = [...flagships, ...fromCms];

  return (
    <section id="portfolio" className="relative py-24 sm:py-32 bg-[#F5F6FC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#1E90FF]">{t.portfolio.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-[#0A0A14] leading-tight">
            {t.portfolio.titleBefore}
            <span className="text-gradient-rubix">{t.portfolio.titleGradient}</span>
            {t.portfolio.titleAfter}
          </h2>
          <p className="mt-4 text-[#0A0A14]/60 text-lg">{t.portfolio.lead}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
              className="group relative flex flex-col rounded-3xl card-soft overflow-hidden hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative h-44 overflow-hidden" style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}99)` }}>
                <div className="absolute inset-0 grid-bg opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white/90 transition-transform group-hover:scale-110 duration-300">
                    <p.Icon size={56} />
                  </div>
                </div>
                <span className="absolute top-3 left-3 font-mono-tech text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/90 text-[#0A0A14] font-bold">
                  {p.category}
                </span>
                {p.year && (
                  <span className="absolute top-3 right-3 font-mono-tech text-[10px] px-2 py-1 rounded-full bg-black/20 text-white">
                    {p.year}
                  </span>
                )}
                {p.status && (
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/35 text-white">
                    <span className={`h-1.5 w-1.5 rounded-full ${p.statusKey === 'live' ? 'bg-[#32CD32]' : 'bg-[#FFD600]'}`} />
                    {p.status}
                  </span>
                )}
              </div>
              <div className="flex flex-col flex-1 p-5">
                <h3 className="font-display font-bold text-xl text-[#0A0A14]">{p.title}</h3>
                {p.description && <p className="mt-1.5 text-[#0A0A14]/55 text-sm leading-relaxed flex-1">{p.description}</p>}
                <div className="mt-4 flex items-center justify-between gap-3">
                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold"
                      style={{ color: p.color }}
                    >
                      {t.portfolio.visit} <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span />
                  )}
                  {p.builtBy && (
                    <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#0A0A14]/35">
                      {t.portfolio.builtBy} {p.builtBy}
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#0A0A14]/40">{t.portfolio.pastTitle}</h3>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PAST_WORK.map((w, i) => {
              const Icon = ICONS[w.icon] || Blocks;
              const copy = t.portfolio.past[w.key];
              return (
                <motion.div
                  key={w.key}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
                  className="flex items-start gap-3 rounded-2xl bg-white/70 border border-black/5 px-4 py-3.5"
                >
                  <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: `${w.color}1a`, color: w.color }}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="font-display font-bold text-[#0A0A14]">{copy.title}</div>
                    <p className="text-sm text-[#0A0A14]/50 leading-snug">{copy.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
