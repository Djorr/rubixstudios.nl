import { motion } from 'framer-motion';
import { Gamepad2, Blocks, Globe, BarChart3, Sprout, Bot } from 'lucide-react';

const STEPS = [
  { icon: Gamepad2, title: 'Gaming oorsprong', desc: 'We leerden elkaar kennen op een Minecraft-server — via een YouTuber op een online gamingplatform.', color: '#FF0055' },
  { icon: Blocks, title: 'Eerste blokken', desc: 'Onze eerste projecten bouwden we in de game zelf. Creatief, technisch en bovenal leuk.', color: '#FFB400' },
  { icon: Globe, title: 'Sprong naar het web', desc: 'Van Minecraft naar websites. Onze eerste lead-generatiesite ging live.', color: '#00C2A8' },
  { icon: BarChart3, title: 'Minecraft-statistieken', desc: 'Een online platform om Minecraft-statistieken live in te zien.', color: '#1E90FF' },
  { icon: Sprout, title: 'Crop AI-applicatie', desc: 'Automatisch croppen én automatisch werkstukjes schrijven met AI.', color: '#16A34A' },
  { icon: Bot, title: 'AI agents & automatisering', desc: 'Vandaag bouwen we AI agents en automatisering — het blok waar we vrolijk van worden.', color: '#FF3366' },
];

export default function Story() {
  return (
    <section id="reis" className="relative py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#00C2A8]">// Onze reis</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-[#0A0A14] leading-tight">
            Van Minecraft-blokken naar
            <br />
            <span className="text-gradient-rubix">AI-studio.</span>
          </h2>
          <p className="mt-5 text-[#0A0A14]/60 text-lg">
            We begonnen als een gamend team, leerden elkaar kennen via Minecraft en groeiden stap voor stap
            uit tot een studio die websites, AI-applicaties en automatisering bouwt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="relative card-soft rounded-3xl p-6 overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="absolute top-3 right-4 font-mono-tech text-5xl font-extrabold text-black/5 group-hover:text-black/10 transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${s.color}1a`, color: s.color }}>
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 font-display font-bold text-xl text-[#0A0A14]">{s.title}</h3>
                <p className="mt-2 text-[#0A0A14]/55 leading-relaxed">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}