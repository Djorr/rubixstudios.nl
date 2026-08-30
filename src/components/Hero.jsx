import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, MousePointerClick } from 'lucide-react';
import { Image } from '@/components/ui/image';
import FloatingCubes from '@/components/FloatingCubes';
import { useT } from '@/lib/i18n';

const HERO_IMG = '/__generating__/3adf8558-d93a-49b5-b8d8-72365d9205a4.png';

export default function Hero() {
  const t = useT();

  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20 bg-[#FAFBFF]">
      <div className="absolute inset-0 -z-10 grid-bg opacity-70" />
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 h-[34rem] w-[34rem] rounded-full bg-[#FF0055]/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-[#00C2A8]/15 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-[#FFD600]/20 blur-[120px]" />
      </div>
      <FloatingCubes />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
            <div className="inline-flex items-center gap-2 rounded-full card-soft px-4 py-1.5 mb-6">
              <Sparkles size={14} className="text-[#FF0055]" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#0A0A14]/70">
                {t.hero.badge}
              </span>
            </div>

            <h1 className="font-display font-extrabold leading-[0.95] text-[#0A0A14] text-5xl sm:text-6xl lg:text-7xl">
              {t.hero.line1}
              <br />
              {t.hero.line2}
              <br />
              <span className="text-gradient-rubix">{t.hero.lineGradient}</span>
              <br />
              {t.hero.line4}
            </h1>

            <p className="mt-7 max-w-xl text-lg text-[#0A0A14]/65 leading-relaxed">
              {t.hero.lead.before}
              <span className="text-[#0A0A14] font-semibold">{t.hero.lead.strong}</span>
              {t.hero.lead.after}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF0055] px-6 py-3.5 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
              >
                {t.hero.ctaPrimary} <ArrowRight size={16} />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-xl card-soft px-6 py-3.5 font-mono-tech text-sm font-bold text-[#0A0A14] hover:bg-white transition-colors"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[#0A0A14]/40 font-mono-tech text-xs">
              <div className="flex items-center gap-2">
                <MousePointerClick size={14} className="text-[#00C2A8]" />
                {t.hero.facts[0]}
              </div>
              <div className="h-3 w-px bg-black/15" />
              <div>{t.hero.facts[1]}</div>
              <div className="h-3 w-px bg-black/15" />
              <div>{t.hero.facts[2]}</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden ring-1 ring-black/10 shadow-2xl shadow-black/20">
              <Image src={HERO_IMG} alt="Rubix Studios cube artwork" className="h-full w-full" fittingType="fill" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAFBFF]/40 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 -left-5 card-soft rounded-2xl px-5 py-4 pulse-glow">
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#0A0A14]/50">{t.hero.statusLabel}</div>
              <div className="font-display font-bold text-[#0A0A14] text-lg flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#32CD32] animate-pulse" />
                {t.hero.statusValue}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-[#0A0A14]/30">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em]">{t.hero.scroll}</span>
        <div className="h-8 w-5 rounded-full border border-black/20 flex justify-center pt-1.5">
          <div className="h-2 w-1 rounded-full bg-black/40 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
