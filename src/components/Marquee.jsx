import { cn } from '@/lib/utils';

const ITEMS = [
  'AI AGENTS', 'WEBSITES', 'AUTOMATISERING', 'BOEKHOUDEN',
  'KLANTENSERVICE', 'INTEGRATIES', 'WEB FLOW', 'DATA',
];
const COLORS = ['#FF0055', '#FFD600', '#00C2A8', '#1E90FF'];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative border-y border-black/10 bg-[#0A0A14] py-5 overflow-hidden">
      <div className="marquee-track gap-8">
        {row.map((t, i) => (
          <div key={i} className="flex items-center gap-8 shrink-0">
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-white/95">{t}</span>
            <span style={{ color: COLORS[i % COLORS.length] }} className="text-2xl">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}