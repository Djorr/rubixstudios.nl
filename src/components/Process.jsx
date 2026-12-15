import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useI18n } from '@/lib/i18n';

const STEPS = [
  { key: 'intro', n: '01', color: '#FF0055' },
  { key: 'design', n: '02', color: '#FFD600' },
  { key: 'build', n: '03', color: '#00C2A8' },
  { key: 'launch', n: '04', color: '#1E90FF' },
];

function StepColumn({ step, index, copy, progress, reduced }) {
  const start = 0.08 + index * 0.16;
  const end = start + 0.24;
  const opacity = useTransform(progress, [start, end], [reduced ? 1 : 0.28, 1]);
  const y = useTransform(progress, [start, end], [reduced ? 0 : 14, 0]);

  return (
    <motion.div style={{ opacity, y }} className="pt-6 border-t border-white/15">
      <div className="flex items-center gap-2.5">
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: step.color }} />
        <span className="font-mono-tech text-xs text-white/55">{step.n}</span>
      </div>
      <h3 className="mt-4 font-display font-semibold text-2xl text-white">
        <span className="sr-only">{step.n}. </span>
        {copy.title}
      </h3>
      <p className="mt-3 text-sm sm:text-base text-white/65 leading-relaxed">{copy.desc}</p>
    </motion.div>
  );
}

/**
 * Calm deep midnight-blue band featuring:
 * 1. Sequential scroll-illuminated 4-step process (01 -> 04)
 * 2. Interactive Rubix Impact Calculator with live tabular readouts & timeline
 */
export default function Process() {
  const { t, lang } = useI18n();
  const c = t.calc;
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'center 0.35'],
  });

  const [people, setPeople] = useState(8);
  const [hoursPerWeek, setHoursPerWeek] = useState(5);

  const annualHours = people * hoursPerWeek * 46;
  const annualValue = annualHours * 55;
  const deliveryWeeks = people > 15 ? 4 : people > 6 ? 3 : 2;

  return (
    <section
      ref={sectionRef}
      id="proces"
      className="relative py-28 sm:py-36 scroll-mt-20 border-y border-white/[0.08] overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #070B18 0%, #0A1530 48%, #070C1B 100%)',
      }}
    >
      {/* Whisper-soft deep sapphire top sheen */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 70% 45% at 50% 0%, rgba(30, 144, 255, 0.16), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]/80">
            {t.process.eyebrow}
          </span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-5xl lg:text-[3.25rem] text-white leading-[1.08] tracking-tight">
            {t.process.titleBefore}
            <span className="text-white/50">{t.process.titleGradient}</span>
          </h2>
        </motion.div>

        {/* Sequential scroll-illuminated 4-step architectural row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {STEPS.map((s, i) => (
            <StepColumn
              key={s.key}
              step={s}
              index={i}
              copy={t.process.steps[s.key]}
              progress={scrollYProgress}
              reduced={reduced}
            />
          ))}
        </div>

        {/* Interactive Impact Estimator card (Capisoft-style calm deep-blue panel) */}
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mt-16 sm:mt-20 rounded-[2rem] bg-[#0B1633]/80 p-6 sm:p-10 metal-rim"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/10">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#60A5FA]">
                {c.eyebrow}
              </span>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                {c.title}
              </h3>
            </div>
            <div className="flex items-center gap-4 font-mono-tech text-[11px] text-white/55">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/40" />
                {c.phaseBuild}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                {c.phaseLive}
              </span>
            </div>
          </div>

          {/* Subtle Q1-Q4 build vs live bar */}
          <div className="mt-6 grid grid-cols-4 gap-3 text-[11px] font-mono-tech text-white/45" aria-hidden="true">
            {['Q1', 'Q2', 'Q3', 'Q4'].map((q, qi) => (
              <div key={q}>
                <div className="mb-2">{q}</div>
                <div className="h-1.5 rounded-full overflow-hidden bg-white/[0.07]">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: qi === 0 ? `${Math.min(100, deliveryWeeks * 22)}%` : '100%',
                      background: qi === 0 ? 'rgba(255,255,255,0.45)' : '#38BDF8',
                      opacity: qi === 0 ? 0.9 : 0.45 + qi * 0.18,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-8 lg:gap-12 items-center">
            {/* Two interactive range sliders */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="calc-people" className="text-white/75">
                    {c.teamLabel}
                  </label>
                  <span className="font-mono-tech font-bold text-white tabular-nums">{people}</span>
                </div>
                <input
                  id="calc-people"
                  type="range"
                  min={1}
                  max={40}
                  value={people}
                  onChange={(e) => setPeople(Number(e.target.value))}
                  className="mt-3 w-full accent-[#38BDF8] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="calc-hours" className="text-white/75">
                    {c.hoursLabel}
                  </label>
                  <span className="font-mono-tech font-bold text-white tabular-nums">
                    {hoursPerWeek}
                    {lang === 'nl' ? 'u' : 'h'}
                  </span>
                </div>
                <input
                  id="calc-hours"
                  type="range"
                  min={1}
                  max={20}
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="mt-3 w-full accent-[#38BDF8] cursor-pointer"
                />
              </div>
            </div>

            {/* Live tabular readouts */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-10">
              <div>
                <div className="text-xs text-white/50">{c.hoursBack}</div>
                <div className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tabular-nums">
                  {annualHours.toLocaleString('nl-NL')}
                </div>
              </div>
              <div>
                <div className="text-xs text-white/50">{c.valueYear}</div>
                <div className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tabular-nums">
                  €{annualValue.toLocaleString('nl-NL')}
                </div>
              </div>
              <div>
                <div className="text-xs text-white/50">{c.delivery}</div>
                <div className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#38BDF8] tabular-nums">
                  {c.weeks(deliveryWeeks)}
                </div>
              </div>
            </div>
          </div>

          <p className="mt-7 text-xs text-white/40">{c.footnote}</p>
        </motion.div>
      </div>
    </section>
  );
}
