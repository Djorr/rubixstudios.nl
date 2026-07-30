import { motion } from 'framer-motion';

const STEPS = [
  { n: '01', title: 'Kennismaking', desc: 'We praten over jouw doel, knelpunten en wensen. Geen jargon, gewoon duidelijk.', color: '#FF0055' },
  { n: '02', title: 'Ontwerp & strategie', desc: 'Een plan met de juiste blokken: web, AI en automatisering op maat.', color: '#FFD600' },
  { n: '03', title: 'Bouw & AI-koppeling', desc: 'We bouwen, koppelen en trainen — transparant en in jouw stijl.', color: '#00F0FF' },
  { n: '04', title: 'Lancering & groei', desc: 'Live, getest en klaar om te schalen. We blijven je cubebuddy.', color: '#32CD32' },
];

export default function Process() {
  return (
    <section id="proces" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#32CD32]">// Proces</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-white leading-tight">
            Van idee naar live,
            <br />
            <span className="text-gradient-rubix">in vier blokken.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative glass rounded-3xl p-6 overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
            >
              <div
                className="absolute -bottom-12 -right-8 font-display font-extrabold text-[7rem] leading-none opacity-10"
                style={{ color: s.color }}
              >
                {s.n}
              </div>
              <div
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl font-display font-extrabold text-lg text-[#05050A]"
                style={{ background: s.color }}
              >
                {s.n}
              </div>
              <h3 className="mt-5 font-display font-bold text-xl text-white">{s.title}</h3>
              <p className="mt-2 text-white/55 leading-relaxed relative">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}