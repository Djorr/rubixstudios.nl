import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Globe, Zap, Calculator, Headset, Blocks, ExternalLink } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { cn } from '@/lib/utils';

const CATEGORY_ICON = {
  'Website': Globe,
  'AI Agent': Bot,
  'Automatisering': Zap,
  'Game': Blocks,
  'Applicatie': Calculator,
};

const CAT_COLOR = {
  'Website': '#00C2A8',
  'AI Agent': '#FF0055',
  'Automatisering': '#FFB400',
  'Game': '#1E90FF',
  'Applicatie': '#16A34A',
};

const EMPTY = [
  { title: 'Lead-generatie website', category: 'Website', description: 'Een conversiegerichte website die automatisch leads verzamelt en doorspekt naar jouw CRM.', year: '2023', color: '#00C2A8' },
  { title: 'Minecraft-statistieken platform', category: 'Applicatie', description: 'Online platform om spelstatistieken live in te zien en te delen.', year: '2023', color: '#1E90FF' },
  { title: 'Crop AI-applicatie', category: 'AI Agent', description: 'Automatisch croppen en automatisch werkstukjes schrijven met AI.', year: '2024', color: '#16A34A' },
  { title: 'AI Agent support', category: 'AI Agent', description: 'Een klantenservice-agent die 24/7 vragen beantwoordt in de stijl van het merk.', year: '2024', color: '#FF0055' },
];

export default function Portfolio() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.Project.list('-created_date', 20)
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const projects = items.length > 0 ? items : EMPTY;
  const showFallback = items.length === 0;

  return (
    <section id="portfolio" className="relative py-24 sm:py-32 bg-[#F5F6FC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#1E90FF]">// Portfolio</span>
            <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-[#0A0A14] leading-tight">
              Gebouwde <span className="text-gradient-rubix">blokken</span>.
            </h2>
            <p className="mt-4 text-[#0A0A14]/60 text-lg">
              Een greep uit projecten die we door de jaren heen hebben gebouwd.
            </p>
          </div>
          {showFallback && (
            <span className="font-mono-tech text-xs text-[#0A0A14]/40 hidden sm:block">
              Projecten toevoegen? Dat kan in het dashboard → Project
            </span>
          )}
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-64 rounded-3xl bg-white/60 animate-pulse border border-black/5" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((p, i) => {
              const cat = p.category || 'Website';
              const Icon = CATEGORY_ICON[cat] || Blocks;
              const color = p.color || CAT_COLOR[cat] || '#FF0055';
              return (
                <motion.div
                  key={p.id || i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
                  className="group relative rounded-3xl card-soft overflow-hidden hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative h-44 overflow-hidden" style={{ background: `linear-gradient(135deg, ${color}, ${color}99)` }}>
                    <div className="absolute inset-0 grid-bg opacity-20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-white/90 transition-transform group-hover:scale-110 duration-300">
                        <Icon size={56} />
                      </div>
                    </div>
                    <span className="absolute top-3 left-3 font-mono-tech text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/90 text-[#0A0A14] font-bold">
                      {cat}
                    </span>
                    {p.year && (
                      <span className="absolute top-3 right-3 font-mono-tech text-[10px] px-2 py-1 rounded-full bg-black/20 text-white">
                        {p.year}
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-xl text-[#0A0A14]">{p.title}</h3>
                    {p.description && <p className="mt-1.5 text-[#0A0A14]/55 text-sm leading-relaxed">{p.description}</p>}
                    {p.project_url && (
                      <a
                        href={p.project_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold"
                        style={{ color }}
                      >
                        Bekijk project <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}