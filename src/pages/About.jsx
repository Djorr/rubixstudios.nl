import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Sparkles, X } from 'lucide-react';
import Seo from '@/components/Seo';
import RubixNav from '@/components/RubixNav';
import AmbientStage3D from '@/components/three/AmbientStage3D';
import Cube3D from '@/components/three/Cube3D';
import SpotlightCard from '@/components/SpotlightCard';
import Founder from '@/components/Founder';
import Footer from '@/components/Footer';
import { useT } from '@/lib/i18n';

/**
 * Dedicated /over-ons page:
 * The 1974 Ernő Rubik origin story, 6 interactive Rubik's Cube -> Rubix practice principles,
 * "Out-of-the-box · Everything is possible" proofs, "Weeks, not months", and the 3 founders.
 */
export default function About() {
  const t = useT();
  const a = t.aboutPage;
  const compare = t.cubeLogic.compare;
  const reduced = useReducedMotion();

  return (
    <div className="relative min-h-screen bg-ink text-white overflow-x-clip">
      <Seo titleKey="about" path="/over-ons" />
      <AmbientStage3D />
      <RubixNav />

      <main id="main" className="relative z-10">
        {/* Hero */}
        <section className="relative pt-28 sm:pt-36 pb-14 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono-tech text-xs text-white/55 hover:text-white transition-colors"
            >
              <ArrowLeft size={14} aria-hidden="true" /> {t.servicePageUi.backHome}
            </Link>

            <div className="mt-8 grid lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-12 items-center">
              <div>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#FF0055]">
                  {a.eyebrow}
                </span>
                <h1 className="mt-4 font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-white leading-[1.06] tracking-tight">
                  {a.titleBefore}
                  <span className="text-gradient-rubix">{a.titleHighlight}</span>
                  {a.titleAfter}
                </h1>
                <p className="mt-5 text-base sm:text-lg text-white/65 leading-relaxed max-w-2xl">
                  {a.lead}
                </p>
              </div>

              {/* Desktop 3D Cube / Mobile sleek 3x3 face graphic */}
              <div className="flex items-center justify-center">
                <div className="hidden lg:flex relative h-[320px] w-[320px] items-center justify-center">
                  <div className="absolute inset-6 rounded-full border border-dashed border-white/[0.11]" aria-hidden="true" />
                  <div
                    className="absolute inset-12 rounded-full blur-3xl opacity-30"
                    style={{ background: 'radial-gradient(circle, #FF0055, #1E90FF, transparent 72%)' }}
                    aria-hidden="true"
                  />
                  <Cube3D mode="solve" className="relative z-10 h-full w-full" />
                </div>

                <div className="lg:hidden w-full rounded-3xl card-dark metal-rim p-5 flex items-center justify-between gap-4">
                  <div className="grid grid-cols-3 gap-1.5 w-24" aria-hidden="true">
                    {['#FF0055', '#1E90FF', '#FFD600', '#00C2A8', '#FFFFFF', '#FF8A00', '#A855F7', '#1E90FF', '#FF0055'].map((c, idx) => (
                      <span
                        key={idx}
                        className="h-6 rounded-md border border-white/15"
                        style={{ backgroundColor: `${c}44` }}
                      />
                    ))}
                  </div>
                  <div className="text-right">
                    <div className="font-display text-2xl font-extrabold text-white">1974 → 2026</div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/50">
                      6 Faces · 1 Studio
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 1974 Origin story */}
        <section className="relative py-12 sm:py-20 border-t border-white/[0.06]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-3xl card-dark metal-rim p-6 sm:p-10 lg:p-12 grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-14 items-start">
              <div>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#FFD600]">
                  {a.origin.eyebrow}
                </span>
                <h2 className="mt-3 font-display font-bold text-2xl sm:text-4xl text-white leading-[1.12] tracking-tight">
                  {a.origin.title}
                </h2>
              </div>
              <div className="space-y-4 text-sm sm:text-base text-white/70 leading-relaxed">
                <p>{a.origin.p1}</p>
                <p>{a.origin.p2}</p>
                <p className="text-white/90 font-medium">{a.origin.p3}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 6 Rubik's Cube Principles -> Practice */}
        <section className="relative py-14 sm:py-24 border-t border-white/[0.06]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-3xl mb-10 sm:mb-14">
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-[1.08] tracking-tight">
                {a.principlesTitle}
              </h2>
              <p className="mt-4 text-sm sm:text-lg text-white/60 leading-relaxed">{a.principlesLead}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {a.principles.map((p, i) => (
                <motion.div
                  key={p.n}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
                  className="h-full"
                >
                  <SpotlightCard color={p.color} className="h-full card-dark metal-rim rounded-3xl p-5 sm:p-7 flex flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl font-display font-bold text-sm text-white"
                        style={{ backgroundColor: `${p.color}28`, color: p.color, border: `1px solid ${p.color}44` }}
                      >
                        {p.n}
                      </span>
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
                    </div>

                    <p className="mt-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5 text-xs sm:text-sm text-white/75 italic leading-relaxed">
                      {p.fact}
                    </p>

                    <h3 className="mt-5 font-display font-bold text-xl text-white">{p.title}</h3>
                    <p className="mt-2 text-sm text-white/60 leading-relaxed flex-1">{p.body}</p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Out-of-the-box · Everything is possible proof */}
        <section className="relative py-14 sm:py-24 border-t border-white/[0.06]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-3xl mb-10">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#00C2A8]">
                {a.outOfBox.eyebrow}
              </span>
              <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl text-white leading-[1.08] tracking-tight">
                {a.outOfBox.title}
              </h2>
              <p className="mt-4 text-sm sm:text-lg text-white/60 leading-relaxed">{a.outOfBox.lead}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {a.outOfBox.items.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group card-dark metal-rim rounded-3xl p-6 flex flex-col hover:border-white/25 hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <Sparkles size={18} className="text-[#FFD600] shrink-0 mt-0.5" aria-hidden="true" />
                    <ArrowUpRight size={16} className="text-white/40 group-hover:text-white transition-colors shrink-0" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display font-bold text-xl text-white leading-snug">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/60 leading-relaxed flex-1">{item.desc}</p>
                  <span className="mt-5 font-mono-tech text-xs font-bold text-[#00C2A8] group-hover:underline underline-offset-4">
                    {t.servicePageUi.viewCase} →
                  </span>
                </Link>
              ))}
            </div>

            {/* Weeks vs Months comparison */}
            <div className="mt-8 rounded-3xl card-dark metal-rim p-6 sm:p-10">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#00C2A8]">
                {compare.eyebrow}
              </span>
              <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-white">{compare.title}</h3>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                  <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-white/45 font-bold">
                    {compare.traditionalLabel}
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {compare.traditionalPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-white/55">
                        <X size={15} className="mt-0.5 shrink-0 text-white/30" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-[#00C2A8]/35 bg-[#00C2A8]/[0.05] p-5">
                  <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#00C2A8] font-bold">
                    {compare.rubixLabel}
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {compare.rubixPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-white/90">
                        <Check size={15} className="mt-0.5 shrink-0 text-[#00C2A8]" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The 3 Founders (full interactive section + modal) */}
        <Founder />

        {/* Bottom CTA */}
        <section className="relative py-14 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="rounded-3xl card-dark metal-rim p-6 sm:p-10 lg:p-12 text-center">
              <h2 className="font-display font-bold text-2xl sm:text-4xl text-white leading-tight">
                {a.ctaTitle}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-white/65 leading-relaxed">
                {a.ctaBody}
              </p>
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="/#contact"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#FF0055] px-6 py-3.5 font-mono-tech text-xs font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
                >
                  {a.ctaButton} <ArrowRight size={15} aria-hidden="true" />
                </a>
                <Link
                  to="/work"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 font-mono-tech text-xs font-bold text-white/85 hover:bg-white/10 hover:text-white transition-colors"
                >
                  {a.ctaWork}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
