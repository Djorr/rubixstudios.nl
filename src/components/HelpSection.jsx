import { motion } from 'framer-motion';
import { Lightbulb, Compass, Wrench, Bot, PiggyBank, HandHeart, ArrowRight } from 'lucide-react';

const POINTS = [
  { icon: Compass, title: 'Geen verkoop, wel advies', desc: 'We duwen je niets door de strot. We laten zien wat écht werkt.', color: '#FF0055' },
  { icon: Lightbulb, title: 'Weet je niet waar je moet beginnen?', desc: 'Geen probleem. Wij denken met je mee en tekenen de route uit.', color: '#FFB400' },
  { icon: Wrench, title: 'Processen verbeteren', desc: 'Knikkeren in je werkflow? We maken ze soepel en overzichtelijk.', color: '#00C2A8' },
  { icon: Bot, title: 'Meer met AI', desc: 'Van AI-agent tot slimme automatisering — we laten AI voor jou werken.', color: '#1E90FF' },
  { icon: PiggyBank, title: 'Lagere kosten', desc: 'Slimmere processen betekenen minder handwerk en minder uitgaven.', color: '#16A34A' },
  { icon: HandHeart, title: 'We doen het samen', desc: 'Van idee tot lancering: jij staat er niet alleen voor.', color: '#FF3366' },
];

export default function HelpSection() {
  return (
    <section className="relative py-24 sm:py-32 bg-white overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-[#FF0055]/8 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#00C2A8]/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FF0055]">// Wij helpen je op weg</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-[#0A0A14] leading-tight">
            We staan <span className="text-gradient-rubix">open voor projecten.</span>
          </h2>
          <p className="mt-5 text-[#0A0A14]/60 text-lg">
            Heb je een idee of weet je niet waar je moet beginnen? Wij zijn er graag om met je mee te denken —
            adviseren, processen verbeteren en zorgen dat dingen minder gaan kosten. We verkopen niet, we helpen.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {POINTS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
                className="card-soft rounded-3xl p-6 hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${p.color}1a`, color: p.color }}>
                  <Icon size={24} />
                </div>
                <h3 className="mt-4 font-display font-bold text-lg text-[#0A0A14]">{p.title}</h3>
                <p className="mt-1.5 text-sm text-[#0A0A14]/55 leading-relaxed">{p.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 rounded-3xl bg-[#0A0A14] p-8 text-center sm:text-left"
        >
          <p className="font-display font-extrabold text-2xl text-white">
            Klaar om je bedrijf future-proof te maken?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF0055] px-6 py-3.5 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink shrink-0"
          >
            Start het gesprek <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}