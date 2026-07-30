import { motion } from 'framer-motion';

const TEAM = [
  { name: 'Lashawn', role: 'Founder & CEO', skill: 'ICT\'er · Fullstack Developer', color: '#FF0055', bio: 'De drijvende kracht achter Rubix Studios. Begon met bouwen in Minecraft en leidt nu de studio.' },
  { name: 'Thomas', role: 'Mede-eigenaar', skill: 'Fullstack Developer', color: '#00C2A8', bio: 'Bouwt robuuste web-apps en zorgt dat alles soepel draait.' },
  { name: 'Jaimy', role: 'Mede-eigenaar', skill: 'Fullstack Developer', color: '#FFB400', bio: 'Van front-end finesse tot achterkant-logica — alles komt samen bij Jaimy.' },
  { name: 'Samuel', role: 'Mede-eigenaar', skill: 'Marketing & Communicatie', color: '#1E90FF', bio: 'Zorgt dat het verhaal van Rubix overeind blijft en de boodschap landt.' },
];

export default function Team() {
  return (
    <section id="team" className="relative py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#16A34A]">// Het team</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-[#0A0A14] leading-tight">
            Viér blokken, <span className="text-gradient-rubix">één studio.</span>
          </h2>
          <p className="mt-5 text-[#0A0A14]/60 text-lg">
            Een klein, scherp team dat samen is gegroeid — van gaming-buddies naar bouwers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group card-soft rounded-3xl p-6 text-center hover:-translate-y-1 transition-transform duration-300"
            >
              <div
                className="mx-auto h-24 w-24 rounded-3xl flex items-center justify-center font-display font-extrabold text-4xl text-white shadow-lg"
                style={{ background: `linear-gradient(135deg, ${m.color}, ${m.color}cc)` }}
              >
                {m.name[0]}
              </div>
              <h3 className="mt-5 font-display font-bold text-xl text-[#0A0A14]">{m.name}</h3>
              <div className="font-mono-tech text-xs uppercase tracking-wider mt-1" style={{ color: m.color }}>
                {m.role}
              </div>
              <div className="font-mono-tech text-xs text-[#0A0A14]/50 mt-1">{m.skill}</div>
              <p className="mt-3 text-sm text-[#0A0A14]/55 leading-relaxed">{m.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}