import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Globe,
  Zap,
  Gamepad2,
  Layers,
  MessageSquareCode,
  Palette,
  Megaphone,
  Clapperboard,
  Mail,
  Send,
  Check,
  Loader2,
  Upload,
  FileText,
  X,
} from 'lucide-react';
import { base44 } from '@/api/base44Client';
import CallPicker, { formatCall } from '@/components/CallPicker';
import { useI18n } from '@/lib/i18n';
import { CONTACT_EMAIL, IDEA_EVENT, IDEA_STORAGE_KEY, LEAD_INBOX, SERVICE_BLOCKS } from '@/lib/site';
import { cn } from '@/lib/utils';

const ICONS = {
  saas: Layers,
  branding: Palette,
  marketing: Megaphone,
  content: Clapperboard,
  web: Globe,
  bot: MessageSquareCode,
  game: Gamepad2,
  automation: Zap,
  ai: Bot,
};

const EMPTY_FORM = { first_name: '', last_name: '', email: '', phone: '', message: '' };
const REQUIRED = ['first_name', 'last_name', 'email', 'message'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Best-effort notification; a failure here must not fail the submission. */
async function notifyStudio(lead) {
  try {
    await base44.integrations.Core.SendEmail({
      to: LEAD_INBOX,
      from_name: 'Rubix Studios website',
      subject: lead.call_label
        ? `Call-verzoek ${lead.call_label}: ${lead.first_name} ${lead.last_name}`
        : `New project request: ${lead.first_name} ${lead.last_name}`,
      body: [
        ...(lead.call_label
          ? [`Gevraagde call: ${lead.call_label} (Nederlandse tijd), nog bevestigen per mail aan ${lead.email}`, '']
          : []),
        `Name: ${lead.first_name} ${lead.last_name}`,
        `E-mail: ${lead.email}`,
        `Phone: ${lead.phone || '-'}`,
        `Services: ${lead.services.length ? lead.services.join(', ') : '-'}`,
        `Attachment: ${lead.file_url || '-'}`,
        '',
        lead.message,
      ].join('\n'),
    });
  } catch {
    // The lead is already stored; the studio can still pick it up from the dashboard.
  }
}

export default function ContactSection() {
  const { lang, t } = useI18n();
  const [call, setCall] = useState({ day: '', time: '' });
  const [selected, setSelected] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [invalid, setInvalid] = useState([]);

  // An idea typed in the hero lands in the message field, with the matching services ticked.
  useEffect(() => {
    const known = SERVICE_BLOCKS.map((b) => b.key);
    const fill = (payload) => {
      if (!payload) return;
      let data = payload;
      if (typeof payload === 'string') {
        try {
          data = JSON.parse(payload);
        } catch {
          data = null;
        }
      }
      if (!data || typeof data !== 'object') data = { message: String(payload) };
      if (data.message) setForm((f) => ({ ...f, message: String(data.message) }));
      const services = (Array.isArray(data.services) ? data.services : []).filter((k) => known.includes(k));
      if (services.length) setSelected((p) => [...new Set([...p, ...services])]);
      try {
        window.sessionStorage.removeItem(IDEA_STORAGE_KEY);
      } catch {
        // ignore: storage is optional
      }
    };
    try {
      fill(window.sessionStorage.getItem(IDEA_STORAGE_KEY));
    } catch {
      // ignore: storage is optional
    }
    const onIdea = (e) => fill(e.detail);
    window.addEventListener(IDEA_EVENT, onIdea);
    return () => window.removeEventListener(IDEA_EVENT, onIdea);
  }, []);

  const toggle = (k) => setSelected((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  const update = (key) => (v) => {
    setForm((f) => ({ ...f, [key]: v }));
    if (invalid.length) setInvalid((list) => list.filter((k) => k !== key));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const missing = REQUIRED.filter((k) => !form[k].trim());
    if (missing.length) {
      setInvalid(missing);
      setError(t.contact.errorRequired);
      document.getElementById(`contact-${missing[0]}`)?.focus();
      return;
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      setInvalid(['email']);
      setError(t.contact.errorEmail);
      document.getElementById('contact-email')?.focus();
      return;
    }
    setInvalid([]);
    setStatus('loading');
    try {
      let file_url = null;
      if (file) {
        const up = await base44.integrations.Core.UploadFile({ file });
        file_url = up.file_url;
      }
      const callLabel = call.day && call.time ? formatCall(call, 'nl') : '';
      const lead = {
        ...form,
        services: selected,
        file_url,
        ...(callLabel ? { call_requested: `${call.day} ${call.time}` } : {}),
      };
      await base44.entities.Lead.create(lead);
      await notifyStudio({ ...lead, call_label: callLabel });
      setStatus('success');
    } catch {
      setError(t.contact.errorGeneric);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <section id="contact" className="relative py-24 sm:py-32 scroll-mt-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-[#16A34A] text-white glow-green">
            <Check size={40} />
          </motion.div>
          <h2 className="mt-6 font-display font-extrabold text-4xl text-white">{t.contact.successTitle}</h2>
          <p className="mt-3 text-white/60 text-lg">
            {call.day && call.time
              ? t.contact.call.success(form.first_name, formatCall(call, lang), form.email)
              : t.contact.successBody(form.first_name, form.email)}
          </p>
          <button
            onClick={() => {
              setStatus('idle');
              setSelected([]);
              setForm(EMPTY_FORM);
              setFile(null);
              setInvalid([]);
              setCall({ day: '', time: '' });
            }}
            type="button"
            className="mt-8 inline-flex items-center gap-2 rounded-xl card-dark px-6 py-3 font-mono-tech text-sm font-bold text-white hover:bg-white/10 transition-colors"
          >
            {t.contact.successAgain}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden scroll-mt-20">
      <div className="pointer-events-none absolute inset-x-0 bottom-[-10%] h-[50vh] -z-10 perspective-grid opacity-55" aria-hidden="true" />
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="float-a absolute top-0 left-1/2 -translate-x-1/2 h-96 w-[36rem] rounded-full bg-[#FF0055]/18 blur-[130px]" />
        <div className="float-b absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-[#1E90FF]/15 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FF0055]">{t.contact.eyebrow}</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-white leading-tight">
            {t.contact.titleBefore}
            <span className="text-gradient-rubix">{t.contact.titleGradient}</span>
          </h2>
          <p className="mt-4 text-white/65 text-lg">{t.contact.lead}</p>
          <p className="mt-3 font-mono-tech text-sm text-white/60">
            {t.contact.mailDirect}{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#FF4D85] hover:text-white hover:underline underline-offset-4 inline-flex items-center gap-1 transition-colors">
              <Mail size={13} aria-hidden="true" /> {CONTACT_EMAIL}
            </a>
          </p>
        </motion.div>

        <div className="border-beam relative rounded-[1.85rem] p-[1.5px] shadow-2xl shadow-black/60">
          <form onSubmit={onSubmit} noValidate className="relative rounded-[calc(1.85rem-1.5px)] bg-[#0B0B15]/95 p-6 sm:p-10">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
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
                      'flex flex-col items-center gap-2 rounded-2xl p-4 border-2 transition-all duration-200 text-center hover:-translate-y-0.5',
                      active ? 'border-transparent text-white shadow-lg shadow-black/40 scale-[1.02]' : 'border-white/10 text-white/70 hover:border-white/30 hover:text-white bg-white/5'
                    )}
                    style={active ? { background: b.color, boxShadow: `0 12px 28px -10px ${b.color}aa` } : {}}
                  >
                    <Icon size={22} aria-hidden="true" />
                  <span className="font-mono-tech text-xs font-bold">{t.contact.blocks[b.key]}</span>
                </button>
              );
            })}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field id="contact-first_name" label={t.contact.fields.firstName}>
              <Input id="contact-first_name" name="given-name" autoComplete="given-name" invalid={invalid.includes('first_name')} value={form.first_name} onChange={update('first_name')} placeholder={t.contact.placeholders.firstName} />
            </Field>
            <Field id="contact-last_name" label={t.contact.fields.lastName}>
              <Input id="contact-last_name" name="family-name" autoComplete="family-name" invalid={invalid.includes('last_name')} value={form.last_name} onChange={update('last_name')} placeholder={t.contact.placeholders.lastName} />
            </Field>
            <Field id="contact-email" label={t.contact.fields.email}>
              <Input id="contact-email" type="email" name="email" autoComplete="email" inputMode="email" invalid={invalid.includes('email')} value={form.email} onChange={update('email')} placeholder={t.contact.placeholders.email} />
            </Field>
            <Field id="contact-phone" label={t.contact.fields.phone}>
              <Input id="contact-phone" type="tel" name="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={update('phone')} placeholder={t.contact.placeholders.phone} />
            </Field>
          </div>

          <div className="mt-4">
            <Field id="contact-message" label={t.contact.fields.message}>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={(e) => update('message')(e.target.value)}
                rows={5}
                aria-invalid={invalid.includes('message') || undefined}
                className={cn(INPUT_CLASS, 'resize-y min-h-[8rem]', invalid.includes('message') && INVALID_CLASS)}
                placeholder={t.contact.placeholders.message}
              />
            </Field>
          </div>

          <div className="mt-4">
            <Field id="contact-file" label={t.contact.fields.upload}>
              {file ? (
                <div className="flex items-center justify-between gap-3 rounded-xl bg-[#FF0055]/8 border border-[#FF0055]/20 px-4 py-3">
                  <div className="flex items-center gap-2 text-white min-w-0">
                    <FileText size={18} className="text-[#FF0055] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-medium truncate">{file.name}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFile(null)}
                    aria-label={t.contact.removeFile}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              ) : (
                <div className="relative flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-white/15 bg-white/5 px-4 py-8 hover:border-[#FF0055] hover:bg-white/10 focus-within:border-[#FF0055] transition-colors">
                  <Upload size={22} className="text-white/50" aria-hidden="true" />
                  <span className="font-mono-tech text-xs text-white/60">{t.contact.placeholders.upload}</span>
                  <input
                    id="contact-file"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                  />
                </div>
              )}
            </Field>
          </div>

          <div className="mt-6">
            <CallPicker value={call} onChange={setCall} />
          </div>

          <p role="alert" aria-live="polite" className={cn('font-mono-tech text-sm text-[#FF4D85]', error ? 'mt-4' : 'sr-only')}>
            {error}
          </p>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF0055] px-6 py-4 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink disabled:opacity-60 disabled:cursor-wait"
          >
            {status === 'loading' ? (
              <><Loader2 size={18} className="animate-spin" /> {t.contact.sending}</>
            ) : (
              <>{t.contact.submit} <Send size={16} /></>
            )}
          </button>
          </form>
        </div>
      </div>
    </section>
  );
}

const INPUT_CLASS =
  'w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/35 transition-colors hover:border-white/20 focus:outline-none focus:border-[#FF0055] focus:ring-2 focus:ring-[#FF0055]/30';
const INVALID_CLASS = 'border-[#FF0055]/70 bg-[#FF0055]/5';

function Field({ id, label, children }) {
  return (
    <div>
      <label htmlFor={id} className="font-mono-tech text-xs uppercase tracking-wider text-white/60 mb-1.5 block">
        {label}
      </label>
      {children}
    </div>
  );
}

function Input({ value, onChange, type = 'text', placeholder, invalid = false, ...rest }) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-invalid={invalid || undefined}
      className={cn(INPUT_CLASS, invalid && INVALID_CLASS)}
      {...rest}
    />
  );
}
