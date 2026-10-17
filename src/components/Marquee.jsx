import { useT } from '@/lib/i18n';

const COLORS = ['#FF0055', '#FFD600', '#00C2A8', '#1E90FF'];

export default function Marquee() {
  const t = useT();
  const row = [...t.marquee, ...t.marquee];

  return (
    <div className="relative border-y border-white/10 bg-[#0D0D18] py-5 overflow-hidden">
      <div className="marquee-track gap-8">
        {row.map((item, i) => (
          <div key={i} className="flex items-center gap-8 shrink-0">
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-white">{item}</span>
            <span style={{ color: COLORS[i % COLORS.length] }} className="text-2xl">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
