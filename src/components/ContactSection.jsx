import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Globe,
  Zap,
  Gamepad2,
  Layers,
  MessageSquareCode,
  Mail,
  Send,
  Check,
  Loader2,
  Upload,
  FileText,
  X,
} from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useT } from '@/lib/i18n';
import { CONTACT_EMAIL, SERVICE_BLOCKS } from '@/lib/site';
import { cn } from '@/lib/utils';

const ICONS = {
  saas: Layers,
  web: Globe,
  bot: MessageSquareCode,
  game: Gamepad2,
  automation: Zap,
  ai: Bot,
};

const EMPTY_FORM = { first_name: '', last_name: '', email: '', phone: '', message: '' };

/** Best-effort notification; a failure here must not fail the submission. */
async function notifyStudio(lead) {
  try {
    await base44.integrations.Core.SendEmail({
      to: CONTACT_EMAIL,
      from_name: 'Rubix Studios website',
      subject: `New project request — ${lead.first_name} ${lead.last_name}`,
      body: [
        `Name: ${lead.first_name} ${lead.last_name}`,
        `E-mail: ${lead.email}`,
        `Phone: ${lead.phone || '—'}`,
        `Services: ${lead.services.length ? lead.services.join(', ') : '—'}`,
        `Attachment: ${lead.file_url || '—'}`,
        '',
        lead.message,
      ].join('\n'),
    });
  } catch {
    // The lead is already stored; the studio can still pick it up from the dashboard.
  }
}

export default function ContactSection() {
  const t = useT();
  const [selected, setSelected] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const toggle = (k) => setSelected((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.first_name || !form.last_name || !form.email || !form.message) {
      setError(t.contact.errorRequired);
      return;
    }
    setStatus('loading');
    try {
      let file_url = null;
      if (file) {
        const up = await base44.integrations.Core.UploadFile({ file });
        file_url = up.file_url;
      }
      const lead = { ...form, services: selected, file_url };
      await base44.entities.Lead.create(lead);
      await notifyStudio(lead);
      setStatus('success');
    } catch {
      setError(t.contact.errorGeneric);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <section id="contact" className="relative py-24 sm:py-32 bg-white">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-[#16A34A] text-white glow-green">
            <Check size={40} />
          </motion.div>
          <h2 className="mt-6 font-display font-extrabold text-4xl text-[#0A0A14]">{t.contact.successTitle}</h2>
          <p className="mt-3 text-[#0A0A14]/60 text-lg">{t.contact.successBody(form.first_name, form.email)}</p>
          <button
            onClick={() => {
              setStatus('idle');
              setSelected([]);
              setForm(EMPTY_FORM);
              setFile(null);
            }}
            className="mt-8 inline-flex items-center gap-2 rounded-xl card-soft px-6 py-3 font-mono-tech text-sm font-bold text-[#0A0A14] hover:bg-white transition-colors"
          >
            {t.contact.successAgain}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-[#FAFBFF] overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-[#FF0055]/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FF0055]">{t.contact.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-[#0A0A14] leading-tight">
            {t.contact.titleBefore}
            <span className="text-gradient-rubix">{t.contact.titleGradient}</span>
          </h2>
          <p className="mt-4 text-[#0A0A14]/60 text-lg">{t.contact.lead}</p>
          <p className="mt-3 font-mono-tech text-sm text-[#0A0A14]/50">
            {t.contact.mailDirect}{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#FF0055] hover:underline inline-flex items-center gap-1">
              <Mail size={13} /> {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <form onSubmit={onSubmit} className="card-soft rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
            {SERVICE_BLOCKS.map((b) => {
              const Icon = ICONS[b.icon];
              const active = selected.includes(b.key);
              return (
                <button
                  type="button"
                  key={b.key}
                  onClick={() => toggle(b.key)}
                  aria-pressed={active}
                  className={cn(
                    'flex flex-col items-center gap-2 rounded-2xl p-4 border-2 transition-all duration-200 text-center',
                    active ? 'border-transparent text-white' : 'border-black/10 text-[#0A0A14]/70 hover:border-black/25 bg-white'
                  )}
                  style={active ? { background: b.color } : {}}
                >
                  <Icon size={22} />
                  <span className="font-mono-tech text-xs font-bold">{t.contact.blocks[b.key]}</span>
                </button>
              );
            })}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label={t.contact.fields.firstName}>
              <Input value={form.first_name} onChange={(v) => setForm({ ...form, first_name: v })} placeholder={t.contact.placeholders.firstName} />
            </Field>
            <Field label={t.contact.fields.lastName}>
              <Input value={form.last_name} onChange={(v) => setForm({ ...form, last_name: v })} placeholder={t.contact.placeholders.lastName} />
            </Field>
            <Field label={t.contact.fields.email}>
              <Input type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder={t.contact.placeholders.email} />
            </Field>
            <Field label={t.contact.fields.phone}>
              <Input value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder={t.contact.placeholders.phone} />
            </Field>
          </div>

          <div className="mt-4">
            <Field label={t.contact.fields.message}>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                className="w-full rounded-xl bg-[#F5F6FC] border border-black/10 px-4 py-3 text-[#0A0A14] placeholder-[#0A0A14]/30 focus:outline-none focus:border-[#FF0055] transition-colors resize-none"
                placeholder={t.contact.placeholders.message}
              />
            </Field>
          </div>

          <div className="mt-4">
            <Field label={t.contact.fields.upload}>
              {file ? (
                <div className="flex items-center justify-between rounded-xl bg-[#FF0055]/8 border border-[#FF0055]/20 px-4 py-3">
                  <div className="flex items-center gap-2 text-[#0A0A14]">
                    <FileText size={18} className="text-[#FF0055]" />
                    <span className="text-sm font-medium truncate max-w-[240px]">{file.name}</span>
                  </div>
                  <button type="button" onClick={() => setFile(null)} className="text-[#0A0A14]/50 hover:text-[#FF0055]">
                    <X size={18} />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-black/15 bg-[#F5F6FC] px-4 py-8 cursor-pointer hover:border-[#FF0055] hover:bg-white transition-colors">
                  <Upload size={22} className="text-[#0A0A14]/40" />
                  <span className="font-mono-tech text-xs text-[#0A0A14]/50">{t.contact.placeholders.upload}</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                  />
                </label>
              )}
            </Field>
          </div>

          {error && <p className="mt-4 text-sm text-[#FF0055] font-mono-tech">{error}</p>}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF0055] px-6 py-4 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink disabled:opacity-60"
          >
            {status === 'loading' ? (
              <><Loader2 size={18} className="animate-spin" /> {t.contact.sending}</>
            ) : (
              <>{t.contact.submit} <Send size={16} /></>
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
      <span className="font-mono-tech text-xs uppercase tracking-wider text-[#0A0A14]/50 mb-1.5 block">{label}</span>
      {children}
    </label>
  );
}

function Input({ value, onChange, type = 'text', placeholder }) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-xl bg-[#F5F6FC] border border-black/10 px-4 py-3 text-[#0A0A14] placeholder-[#0A0A14]/30 focus:outline-none focus:border-[#FF0055] transition-colors"
    />
  );
}
