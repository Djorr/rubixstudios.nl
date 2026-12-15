import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Sparkles, X } from 'lucide-react';
import SpotlightCard from '@/components/SpotlightCard';
import Tilt from '@/components/Tilt';
import { useT } from '@/lib/i18n';

/**
 * Landing page section translating real Rubik's Cube logic ("Wist je dat?")
 * into how Rubix Studios thinks out-of-the-box and delivers in weeks instead of months.
 */
export default function RubixCubeLogic() {
  const t = useT();
  const c = t.cubeLogic;
  const reduced = useReducedMotion();

  return (
    <section id="rubix-logica" className="relative py-14 sm:py-24 lg:py-32 border-t border-white/[0.06] scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-3xl">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">
              {c.eyebrow}
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl text-white leading-[1.08] tracking-tight">
              {c.titleBefore}
              <span className="text-gradient-rubix">{c.titleHighlight}</span>
            </h2>
            <p className="mt-4 text-sm sm:text-lg text-white/60 leading-relaxed">{c.lead}</p>
          </div>

          <Link
            to="/over-ons"
            className="group inline-flex self-start lg:self-end shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 font-mono-tech text-xs font-bold text-white hover:bg-white hover:text-[#07070D] transition-all"
          >
            <Sparkles size={14} className="text-[#FF0055] group-hover:text-[#07070D] shrink-0" aria-hidden="true" />
            <span>{c.readStoryCta}</span>
            <ArrowRight size={14} className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        {/* 3 "Wist je dat?" Rubik's Cube -> Practice cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {c.facts.map((item, i) => (
            <motion.div
              key={item.badge}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="h-full"
            >
              <Tilt max={3} className="h-full">
                <SpotlightCard color={item.color} className="h-full card-dark metal-rim rounded-3xl p-5 sm:p-7 flex flex-col">
                  <span
                    className="self-start inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] font-bold"
                    style={{
                      borderColor: `${item.color}44`,
                      backgroundColor: `${item.color}14`,
                      color: item.color,
                    }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    {item.badge}
                  </span>

                  <p className="mt-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5 text-sm text-white/80 leading-relaxed italic">
                    “{item.cubeFact}”
                  </p>

                  <h3 className="mt-5 font-display font-bold text-xl sm:text-2xl text-white leading-snug">
                    {item.rubixTitle}
                  </h3>
                  <p className="mt-2 text-sm text-white/60 leading-relaxed flex-1">
                    {item.rubixBody}
                  </p>
                </SpotlightCard>
              </Tilt>
            </motion.div>
          ))}
        </div>

        {/* Calm "Weeks, not months · Fair costs" comparison */}
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="mt-6 sm:mt-8 rounded-3xl card-dark metal-rim p-5 sm:p-8 lg:p-10"
        >
          <div className="max-w-2xl mb-6 sm:mb-8">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#00C2A8]">
              {c.compare.eyebrow}
            </span>
            <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-white leading-tight">
              {c.compare.title}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 sm:p-6">
              <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-white/45 font-bold">
                {c.compare.traditionalLabel}
              </div>
              <ul className="mt-4 space-y-3">
                {c.compare.traditionalPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-white/55 leading-relaxed">
                    <X size={15} className="mt-0.5 shrink-0 text-white/30" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#00C2A8]/35 bg-[#00C2A8]/[0.05] p-5 sm:p-6">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#00C2A8] font-bold">
                <span className="h-2 w-2 rounded-full bg-[#00C2A8]" />
                {c.compare.rubixLabel}
              </div>
              <ul className="mt-4 space-y-3">
                {c.compare.rubixPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-white/90 leading-relaxed">
                    <Check size={15} className="mt-0.5 shrink-0 text-[#00C2A8]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
