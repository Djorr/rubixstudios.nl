import { motion } from 'framer-motion';
import { Heart, Rocket, Users, Cpu } from 'lucide-react';
import { Image } from '@/components/ui/image';

const STUDIO_IMG = 'https://media.base44.com/images/public/6a6bca4b1fa18af01c7dd149/3bae8ff48_generated_f16695c1.png';

const CREDS = [
  { icon: Users, label: 'Initiatiefmedewerker', desc: 'Neemt de leiding, pakt door.', color: '#FF0055' },
  { icon: Heart, label: 'Klantenservice', desc: 'Echte aandacht, opgelost.', color: '#00F0FF' },
  { icon: Cpu, label: 'Tech & AI mastery', desc: 'Bouwt wat de toekomst vraagt.', color: '#FFD600' },
  { icon: Rocket, label: 'ZZP-boekhouden', desc: 'Overzicht, automatisch.', color: '#32CD32' },
];

const STATS = [
  { value: '24/7', label: 'AI draait door' },
  { value: '100%', label: 'Op maat' },
  { value: '1', label: 'Studio, alles' },
];

export default function StudioStory() {
  return (
    <section id="studio" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-[#FFD600]/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#32CD32]/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* visual */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden ring-1 ring-white/10 shadow-2xl shadow-black/50">
              <Image src={STUDIO_IMG} alt="Rubix Studios werkruimte" className="h-full w-full" fittingType="fill" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-transparent to-transparent" />
            </div>
            <div className="absolute -top-5 -right-5 grid grid-cols-3 gap-2 glass rounded-2xl p-4">
              {STATS.map((s) => (
                <div key={s.label} className="text-center px-2">
                  <div className="font-display font-extrabold text-xl text-white">{s.value}</div>
                  <div className="font-mono-tech text-[9px] uppercase tracking-wider text-white/50 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* text */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FFD600]">// De studio</span>
            <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-white leading-tight">
              Vrolijk waar het kan,
              <br />
              <span className="text-gradient-rubix">professioneel</span> waar het moet.
            </h2>
            <p className="mt-5 text-white/60 text-lg leading-relaxed">
              Rubix Studios is de studio van een zelfstandige bouwer met ervaring als
              initiatiefmedewerker én klantenservice. Geen bureaucratische agency —
              wel iemand die snapt wat jouw bedrijf nodig heeft en het véél te leuk
              vindt om met AI te bouwen.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              {CREDS.map((c) => {
                const Icon = c.icon;
                return (
                  <div key={c.label} className="glass rounded-2xl p-4 flex items-start gap-3">
                    <div
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{ background: `${c.color}1a`, color: c.color }}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <div className="font-display font-bold text-white text-sm">{c.label}</div>
                      <div className="text-white/50 text-sm">{c.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}