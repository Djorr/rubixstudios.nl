import { useT } from '@/lib/i18n';

const COLORS = ['#FF0055', '#FFD600', '#00C2A8', '#1E90FF'];

/** Quiet architectural discipline marquee strip. */
export default function Marquee() {
  const t = useT();
  const row = [...t.marquee, ...t.marquee];

  return (
    <div className="relative border-y border-dashed border-white/[0.08] bg-[#090A11] py-6 overflow-hidden">
      <div className="marquee-track gap-10">
        {row.map((item, i) => (
          <div key={i} className="flex items-center gap-10 shrink-0">
            <span className="font-display font-medium text-xl sm:text-2xl tracking-tight text-white/65">
              {item}
            </span>
            <span
              style={{ backgroundColor: COLORS[i % COLORS.length] }}
              className="h-1.5 w-1.5 rounded-full opacity-75"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
