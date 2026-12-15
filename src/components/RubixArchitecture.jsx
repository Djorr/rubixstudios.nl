import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Bot, CheckCircle2, Cpu, Layers, Palette, TrendingUp } from 'lucide-react';
import { useT } from '@/lib/i18n';

const INPUT_ICONS = [Palette, Layers, Cpu, TrendingUp];
const MATRIX_COLORS = [
  '#FF0055', '#1E90FF', '#FFD600',
  '#00C2A8', '#FFFFFF', '#A855F7',
  '#FF8A00', '#1E90FF', '#00C2A8',
];

/**
 * Calm system architecture diagram showing how Rubix Studios links brand,
 * existing tools, manual processes and growth goals through one 3×3 Rubix Core
 * into live working software, AI workflows and measurable pipeline.
 */
export default function RubixArchitecture() {
  const t = useT();
  const a = t.architecture;
  const reduced = useReducedMotion();
  const [hoveredInput, setHoveredInput] = useState(null);

  return (
    <section className="relative py-28 sm:py-36 border-t border-dashed border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Two-column editorial header */}
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-16 items-start">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">
              {a.eyebrow}
            </span>
            <h2 className="mt-4 font-display font-semibold text-3xl sm:text-5xl leading-[1.08] tracking-tight">
              <span className="text-white block">{a.titlePrimary}</span>
              <span className="text-white/40 block">{a.titleMuted}</span>
            </h2>
          </div>

          <div className="space-y-4 text-base text-white/60 leading-relaxed lg:pt-8">
            <p>{a.body1}</p>
            <p>{a.body2}</p>
          </div>
        </div>

        {/* Calm architectural flow board */}
        <div className="mt-14 sm:mt-16 rounded-[2rem] bg-[#0B0C13]/90 p-6 sm:p-10 metal-rim overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-6 items-center">
            {/* Left column: Inputs */}
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-white/40 mb-4">
                {a.leftTitle}
              </div>
              <div className="space-y-3">
                {a.inputs.map((item, i) => {
                  const Icon = INPUT_ICONS[i % INPUT_ICONS.length];
                  const active = hoveredInput === i;
                  return (
                    <motion.div
                      key={item.label}
                      initial={reduced ? { opacity: 0 } : { opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.45, delay: i * 0.07 }}
                      onMouseEnter={() => setHoveredInput(i)}
                      onMouseLeave={() => setHoveredInput(null)}
                      className="flex items-center gap-3.5 rounded-2xl border bg-[#0F101A]/90 px-4 py-3.5 transition-colors duration-200"
                      style={{
                        borderColor: active ? `${item.color}66` : 'rgba(255,255,255,0.075)',
                      }}
                    >
                      <span
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${item.color}18`, color: item.color }}
                      >
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-sm font-semibold text-white">
                          {item.label}
                        </div>
                        <div className="text-xs text-white/45 truncate">{item.sub}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Center: SVG connectors + pulsing 3×3 Rubix Core Matrix */}
            <div className="flex items-center justify-center py-4 lg:py-0">
              {/* Left subtle SVG flow lines */}
              <svg
                viewBox="0 0 88 260"
                className="hidden lg:block w-20 h-[260px] shrink-0"
                fill="none"
                aria-hidden="true"
              >
                {[32, 96, 164, 228].map((y, idx) => {
                  const col = a.inputs[idx].color;
                  const hi = hoveredInput === idx;
                  return (
                    <g key={y}>
                      <path
                        d={`M 0 ${y} C 44 ${y}, 44 130, 88 130`}
                        stroke={hi ? col : 'rgba(255,255,255,0.12)'}
                        strokeWidth={hi ? 1.8 : 1.1}
                        className="transition-colors duration-300"
                      />
                      {!reduced && (
                        <motion.path
                          d={`M 0 ${y} C 44 ${y}, 44 130, 88 130`}
                          stroke={col}
                          strokeWidth="1.5"
                          strokeDasharray="16 140"
                          animate={{ strokeDashoffset: [156, 0] }}
                          transition={{
                            duration: 3.2,
                            repeat: Infinity,
                            ease: 'linear',
                            delay: idx * 0.65,
                          }}
                          opacity={hi ? 0.95 : 0.45}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* 3×3 Rubix Core Matrix */}
              <motion.div
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6 }}
                className="relative flex flex-col items-center rounded-3xl border border-white/10 bg-[#0D0E18] p-5 shadow-2xl shadow-black/60"
              >
                <div className="grid grid-cols-3 gap-2">
                  {MATRIX_COLORS.map((hex, i) => (
                    <motion.div
                      key={i}
                      animate={
                        reduced
                          ? undefined
                          : {
                              opacity: [0.35, 0.92, 0.35],
                              scale: [0.96, 1, 0.96],
                            }
                      }
                      transition={{
                        duration: 3.4,
                        repeat: Infinity,
                        delay: (i % 3) * 0.35 + Math.floor(i / 3) * 0.25,
                        ease: 'easeInOut',
                      }}
                      className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl border border-white/10 flex items-center justify-center"
                      style={{
                        background:
                          i === 4
                            ? 'linear-gradient(135deg, rgba(255,255,255,0.16), rgba(255,255,255,0.04))'
                            : `linear-gradient(135deg, ${hex}26, rgba(255,255,255,0.02))`,
                      }}
                    >
                      {i === 4 && <Bot size={18} className="text-white/90" aria-hidden="true" />}
                    </motion.div>
                  ))}
                </div>
                <div className="mt-4 text-center">
                  <div className="font-display text-sm font-bold text-white">{a.centerTitle}</div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white/45 mt-0.5">
                    {a.centerSub}
                  </div>
                </div>
              </motion.div>

              {/* Right subtle SVG flow lines */}
              <svg
                viewBox="0 0 88 260"
                className="hidden lg:block w-20 h-[260px] shrink-0"
                fill="none"
                aria-hidden="true"
              >
                {[32, 96, 164, 228].map((y, idx) => {
                  const col = a.inputs[idx].color;
                  return (
                    <g key={y}>
                      <path
                        d={`M 0 130 C 44 130, 44 ${y}, 88 ${y}`}
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="1.1"
                      />
                      {!reduced && (
                        <motion.path
                          d={`M 0 130 C 44 130, 44 ${y}, 88 ${y}`}
                          stroke={col}
                          strokeWidth="1.5"
                          strokeDasharray="16 140"
                          animate={{ strokeDashoffset: [156, 0] }}
                          transition={{
                            duration: 3.2,
                            repeat: Infinity,
                            ease: 'linear',
                            delay: 0.8 + idx * 0.65,
                          }}
                          opacity="0.45"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Right column: Outputs */}
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-white/40 mb-4">
                {a.rightTitle}
              </div>
              <div className="space-y-3">
                {a.outputs.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.45, delay: i * 0.07 }}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/[0.075] bg-[#0F101A]/90 px-4 py-3.5"
                  >
                    <CheckCircle2 size={17} className="shrink-0 text-[#00C2A8]/85" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="font-display text-sm font-semibold text-white">
                        {item.label}
                      </div>
                      <div className="text-xs text-white/45 truncate">{item.sub}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
