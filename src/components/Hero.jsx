import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import BuildPreview from '@/components/BuildPreview';
import { useT } from '@/lib/i18n';

export default function Hero() {
  const t = useT();
  const h = t.hero;

  return (
    <section id="top" className="relative isolate min-h-[100svh] flex items-center overflow-hidden pt-28 pb-16 sm:pb-20">
      <div className="absolute inset-0 -z-10 grid-bg-dark" />
      {/* Phones get gradients instead of the blurred glows below (see index.css). */}
      <div
        className="absolute inset-0 -z-10 md:hidden"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 0% 0%, rgba(255,0,85,0.28), transparent 55%), radial-gradient(circle at 100% 45%, rgba(30,144,255,0.22), transparent 55%), radial-gradient(circle at 30% 100%, rgba(0,194,168,0.16), transparent 55%)',
        }}
      />
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-[#FF0055]/25 blur-[140px]" />
        <div className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-[#1E90FF]/20 blur-[140px]" />
        <div className="absolute -bottom-40 left-1/4 h-[28rem] w-[28rem] rounded-full bg-[#00C2A8]/15 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 mb-7">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#32CD32] opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#32CD32]" />
              </span>
              <span className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.16em] text-white/70">{h.badge}</span>
            </div>

            <h1 className="font-display font-extrabold leading-[0.98] tracking-tight text-white text-[2.6rem] sm:text-6xl lg:text-7xl">
              <span className="block text-white/55">{h.line1}</span>
              <span className="block text-gradient-rubix pb-1">{h.lineGradient}</span>
              <span className="block">{h.line2}</span>
            </h1>

            <p className="mt-7 max-w-xl text-base sm:text-lg text-white/65 leading-relaxed">{h.lead}</p>

            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF0055] px-6 py-4 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
              >
                {h.ctaPrimary} <ArrowRight size={16} />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-4 font-mono-tech text-sm font-bold text-white hover:bg-white/10 transition-colors"
              >
                {h.ctaSecondary}
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-3 sm:gap-6 max-w-xl">
              {h.stats.map((s) => (
                <div key={s.label} className="border-l border-white/10 pl-3 sm:pl-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display font-extrabold text-xl sm:text-3xl text-white whitespace-nowrap">{s.value}</dd>
                  <dd className="mt-1 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-white/45 leading-snug">{s.label}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="relative mt-6 lg:mt-0 pb-8"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#FF0055]/30 via-[#1E90FF]/20 to-[#00C2A8]/30 blur-2xl" aria-hidden="true" />
            <BuildPreview />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
