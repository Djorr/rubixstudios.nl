import { motion } from 'framer-motion';
import { useT } from '@/lib/i18n';
import { TEAM_MEMBERS } from '@/lib/site';

export default function Team() {
  const t = useT();

  return (
    <section id="team" className="relative py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#16A34A]">{t.team.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-[#0A0A14] leading-tight">
            {t.team.titleBefore}
            <span className="text-gradient-rubix">{t.team.titleGradient}</span>
          </h2>
          <p className="mt-5 text-[#0A0A14]/60 text-lg">{t.team.lead}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM_MEMBERS.map((m, i) => {
            const copy = t.team.members[m.key];
            return (
              <motion.div
                key={m.key}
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
                  {copy.role}
                </div>
                <p className="mt-3 text-sm text-[#0A0A14]/55 leading-relaxed">{copy.bio}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
