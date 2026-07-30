const ITEMS = [
  'AI AGENTS', 'WEBSITES', 'AUTOMATISERING', 'BOEKHOUDEN',
  'KLANTENSERVICE', 'INTEGRATIES', 'WEB FLOW', 'DATA',
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative border-y border-white/10 bg-[#08080F] py-5 overflow-hidden">
      <div className="marquee-track gap-8">
        {row.map((t, i) => (
          <div key={i} className="flex items-center gap-8 shrink-0">
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-white/90">{t}</span>
            <span className="text-[#FF0055] text-2xl">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}