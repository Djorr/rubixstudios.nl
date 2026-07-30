import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Globe, Zap, Calculator, Headset, Blocks, Send, Check, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { cn } from '@/lib/utils';

const BLOCKS = [
  { key: 'AI Agent', icon: Bot, color: '#FF0055' },
  { key: 'Website', icon: Globe, color: '#00F0FF' },
  { key: 'Automatisering', icon: Zap, color: '#FFD600' },
  { key: 'Boekhouden', icon: Calculator, color: '#32CD32' },
  { key: 'Klantenservice', icon: Headset, color: '#FF3366' },
  { key: 'Integratie', icon: Blocks, color: '#1E90FF' },
];

export default function ContactSection() {
  const [selected, setSelected] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState('');

  const toggle = (k) =>
    setSelected((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.message) {
      setError('Vul naam, e-mail en bericht in.');
      return;
    }
    setStatus('loading');
    try {
      await base44.entities.Lead.create({
        name: form.name,
        email: form.email,
        company: form.company,
        message: form.message,
        services: selected,
      });
      setStatus('success');
    } catch (err) {
      setError('Er ging iets mis. Probeer het opnieuw.');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <section id="contact" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-[#32CD32] text-[#05050A] glow-green"
          >
            <Check size={40} />
          </motion.div>
          <h2 className="mt-6 font-display font-extrabold text-4xl text-white">Jouw blok is gebouwd! 🎉</h2>
          <p className="mt-3 text-white/60 text-lg">
            Bedankt, {form.name.split(' ')[0]}. Rubix Studios neemt snel contact met je op.
          </p>
          <button
            onClick={() => {
              setStatus('idle');
              setSelected([]);
              setForm({ name: '', email: '', company: '', message: '' });
            }}
            className="mt-8 inline-flex items-center gap-2 rounded-xl glass px-6 py-3 font-mono-tech text-sm font-bold text-white hover:bg-white/10 transition-colors"
          >
            Nog een project starten
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-[#FF0055]/15 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FF0055]">// Contact</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-white leading-tight">
            Bouw <span className="text-gradient-rubix">jouw project</span>
          </h2>
          <p className="mt-4 text-white/60 text-lg">
            Klik de blokken die je nodig hebt, vul je gegevens in en stuur het de studio in.
          </p>
        </div>

        <form onSubmit={onSubmit} className="glass rounded-3xl p-6 sm:p-10">
          {/* block picker */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
            {BLOCKS.map((b) => {
              const Icon = b.icon;
              const active = selected.includes(b.key);
              return (
                <button
                  type="button"
                  key={b.key}
                  onClick={() => toggle(b.key)}
                  className={cn(
                    'flex flex-col items-center gap-2 rounded-2xl p-4 border-2 transition-all duration-200',
                    active
                      ? 'border-transparent text-[#05050A]'
                      : 'border-white/10 text-white/70 hover:border-white/25'
                  )}
                  style={active ? { background: b.color } : { background: 'rgba(255,255,255,0.03)' }}
                >
                  <Icon size={24} />
                  <span className="font-mono-tech text-xs font-bold">{b.key}</span>
                </button>
              );
            })}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Naam *">
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#FF0055] transition-colors"
                placeholder="Jan de Vries"
              />
            </Field>
            <Field label="E-mail *">
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#FF0055] transition-colors"
                placeholder="jan@bedrijf.nl"
              />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="Bedrijf (optioneel)">
              <input
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#FF0055] transition-colors"
                placeholder="Bedrijf B.V."
              />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="Vertel over je project *">
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#FF0055] transition-colors resize-none"
                placeholder="Wat wil je bouwen of automatiseren?"
              />
            </Field>
          </div>

          {error && <p className="mt-4 text-sm text-[#FF3366] font-mono-tech">{error}</p>}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF0055] px-6 py-4 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink disabled:opacity-60"
          >
            {status === 'loading' ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Bezig met bouwen…
              </>
            ) : (
              <>
                Verstuur project <Send size={16} />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="font-mono-tech text-xs uppercase tracking-wider text-white/50 mb-1.5 block">{label}</span>
      {children}
    </label>
  );
}