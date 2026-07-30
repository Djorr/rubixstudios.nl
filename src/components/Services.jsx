import { motion } from 'framer-motion';
import { Bot, Globe, Zap, Calculator, Headset, Blocks } from 'lucide-react';
import { cn } from '@/lib/utils';

const SERVICES = [
  {
    icon: Bot,
    title: 'AI Agents',
    desc: 'Slimme agents die meedenken, vragen beantwoorden en taken overnemen — 24/7, in jouw stijl.',
    color: '#FF0055',
    bg: 'bg-[#FF0055]/10',
    span: 'lg:col-span-2 lg:row-span-2',
    tag: 'Flagship',
  },
  {
    icon: Globe,
    title: 'Websites',
    desc: 'Snelle, vreugdevolle sites die converteren en jouw merk laten stralen.',
    color: '#00F0FF',
    bg: 'bg-[#00F0FF]/10',
    span: '',
    tag: 'Web',
  },
  {
    icon: Zap,
    title: 'Automatisering',
    desc: 'Processen die zichzelf draaien — van facturen tot e-mails.',
    color: '#FFD600',
    bg: 'bg-[#FFD600]/10',
    span: '',
    tag: 'Flow',
  },
  {
    icon: Calculator,
    title: 'Boekhouden',
    desc: 'ZZP-boekhouding overzichtelijk en automatisch bijgehouden.',
    color: '#32CD32',
    bg: 'bg-[#32CD32]/10',
    span: '',
    tag: 'Fin',
  },
  {
    icon: Headset,
    title: 'Klantenservice',
    desc: 'Echte support-ervaring, ingebouwd in je systemen en AI.',
    color: '#FF3366',
    bg: 'bg-[#FF3366]/10',
    span: '',
    tag: 'Care',
  },
  {
    icon: Blocks,
    title: 'Integraties',
    desc: 'Alles met alles verbonden — tools die samen als één blok draaien.',
    color: '#1E90FF',
    bg: 'bg-[#1E90FF]/10',
    span: 'lg:col-span-2',
    tag: 'Connect',
  },
];

export default function Services() {
  return (
    <section id="diensten" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#00F0FF]">
            // Diensten
          </span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-white leading-tight">
            Alles wat je nodig hebt,
            <br />
            <span className="text-gradient-rubix">in één studio.</span>
          </h2>
          <p className="mt-5 text-white/60 text-lg">
            Elk blok is een dienst. Kies ze apart of stapel ze tot een complete automatiseringsmachine.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:auto-rows-[220px]">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={cn(
                  'group relative rounded-3xl glass p-6 overflow-hidden hover:-translate-y-1 transition-all duration-300',
                  s.span
                )}
              >
                <div
                  className="absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl opacity-40 group-hover:opacity-70 transition-opacity"
                  style={{ background: s.color }}
                />
                <div className="relative flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={cn('inline-flex h-12 w-12 items-center justify-center rounded-2xl', s.bg)}
                      style={{ color: s.color }}
                    >
                      <Icon size={24} />
                    </div>
                    <span
                      className="font-mono-tech text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border"
                      style={{ borderColor: `${s.color}40`, color: s.color }}
                    >
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white">{s.title}</h3>
                  <p className="mt-2 text-white/55 leading-relaxed flex-1">{s.desc}</p>
                  <div
                    className="mt-4 font-mono-tech text-xs flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: s.color }}
                  >
                    Meer weten →
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}