import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Loader2, Mail, PhoneCall } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Image } from '@/components/ui/image';
import { useI18n } from '@/lib/i18n';
import { getJourneySnapshot, trackEvent } from '@/lib/journey';
import { CONTACT_EMAIL, FOUNDERS, IDEA_EVENT, IDEA_STORAGE_KEY, LEAD_INBOX } from '@/lib/site';
import { cn } from '@/lib/utils';

const EMPTY_FORM = { name: '', phone: '', email: '', message: '' };
const REQUIRED = ['name', 'phone'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function splitName(fullName) {
  const clean = String(fullName || '').trim();
  const idx = clean.indexOf(' ');
  if (idx === -1) return { first_name: clean, last_name: '' };
  return { first_name: clean.slice(0, idx), last_name: clean.slice(idx + 1).trim() };
}

/** Best-effort Discord webhook notification via our server-side /api/discord-lead route. */
async function notifyDiscord(lead, journey) {
  try {
    const res = await fetch('/api/discord-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lead, journey }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** Best-effort notifications (e-mail + Discord); a failure here must not fail the submission. */
async function notifyStudio(lead, journey) {
  const fullName = [lead.first_name, lead.last_name].filter(Boolean).join(' ').trim();
  const emailPromise = (async () => {
    try {
      await base44.integrations.Core.SendEmail({
        to: LEAD_INBOX,
        from_name: 'Rubix Studios website',
        subject: `Terugbelverzoek: ${fullName} (${lead.phone})`,
        body: [
          `Naam: ${fullName}`,
          `Telefoon: ${lead.phone}`,
          `E-mail: ${lead.email || '-'}`,
          '',
          lead.message || '(Alleen contactgegevens achtergelaten — direct bellen)',
        ].join('\n'),
      });
    } catch {
      // Lead is stored and/or sent to Discord.
    }
  })();

  const [, discordOk] = await Promise.all([emailPromise, notifyDiscord(lead, journey)]);
  return { discordOk };
}

export default function ContactSection() {
  const { lang, t } = useI18n();
  const [form, setForm] = useState(EMPTY_FORM);
  const [aiServices, setAiServices] = useState([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [invalid, setInvalid] = useState([]);

  // If the visitor came from the AI analyzer, keep the suggested context attached automatically.
  useEffect(() => {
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
      setForm((f) => ({
        ...f,
        ...(data.name ? { name: String(data.name) } : {}),
        ...(data.phone ? { phone: String(data.phone) } : {}),
        ...(data.message ? { message: String(data.message) } : {}),
      }));
      if (Array.isArray(data.services) && data.services.length) {
        setAiServices(data.services);
      }
      try {
        window.sessionStorage.removeItem(IDEA_STORAGE_KEY);
      } catch {
        // ignore
      }
    };
    try {
      fill(window.sessionStorage.getItem(IDEA_STORAGE_KEY));
    } catch {
      // ignore
    }
    const onIdea = (e) => fill(e.detail);
    window.addEventListener(IDEA_EVENT, onIdea);
    return () => window.removeEventListener(IDEA_EVENT, onIdea);
  }, []);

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
    const cleanEmail = form.email.trim();
    if (cleanEmail && !EMAIL_RE.test(cleanEmail)) {
      setInvalid(['email']);
      setError(t.contact.errorEmail);
      document.getElementById('contact-email')?.focus();
      return;
    }

    setInvalid([]);
    setStatus('loading');
    try {
      const { first_name, last_name } = splitName(form.name);
      const cleanMessage = form.message.trim();
      const lead = {
        name: form.name.trim(),
        first_name,
        last_name: last_name || '-',
        phone: form.phone.trim(),
        email: cleanEmail || '',
        message: cleanMessage,
        services: aiServices,
      };
      trackEvent(
        cleanMessage
          ? 'Terugbelverzoek verstuurd (met kort bericht)'
          : 'Terugbelverzoek verstuurd (alleen naam & nummer)'
      );
      const journey = getJourneySnapshot(lang);

      let stored = false;
      try {
        await base44.entities.Lead.create({
          first_name: lead.first_name,
          last_name: lead.last_name,
          phone: lead.phone,
          ...(lead.email ? { email: lead.email } : {}),
          message: lead.message || 'Direct terugbelverzoek via contactformulier.',
          services: lead.services,
        });
        stored = true;
      } catch (storeErr) {
        // In local frontend-only dev without a Base44 backend, still allow testing the Discord webhook.
        if (!import.meta.env.DEV) throw storeErr;
      }

      const { discordOk } = await notifyStudio(lead, journey);
      if (!stored && !discordOk) {
        throw new Error('Lead submission failed');
      }
      setStatus('success');
    } catch {
      setError(t.contact.errorGeneric);
      setStatus('error');
    }
  };

  if (status === 'success') {
    const firstName = splitName(form.name).first_name || form.name;
    return (
      <section id="contact" className="relative py-24 sm:py-32 scroll-mt-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-[#16A34A] text-white glow-green"
          >
            <Check size={40} />
          </motion.div>
          <h2 className="mt-6 font-display font-extrabold text-4xl text-white">{t.contact.successTitle}</h2>
          <p className="mt-3 text-white/65 text-lg">{t.contact.successBody(firstName, form.phone)}</p>
          <button
            onClick={() => {
              setStatus('idle');
              setAiServices([]);
              setForm(EMPTY_FORM);
              setInvalid([]);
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
    <section id="contact" className="relative py-16 sm:py-24 lg:py-32 overflow-hidden scroll-mt-20">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 65% 48% at 50% 0%, rgba(255, 0, 85, 0.11), transparent 70%), radial-gradient(ellipse 55% 42% at 20% 80%, rgba(30, 144, 255, 0.1), transparent 72%)',
        }}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2rem] bg-[#0B0C15]/95 metal-rim overflow-hidden"
        >
          {/* Subtle top Rubix hairline accent */}
          <div
            className="h-[2px] w-full"
            style={{ background: 'linear-gradient(90deg, #FF0055, #FFD600, #00C2A8, #1E90FF)' }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-10 p-6 sm:p-10 lg:p-12 items-center">
            {/* Left: Personal, high-trust founder pitch */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00C2A8]/35 bg-[#00C2A8]/12 px-3.5 py-1.5">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#00C2A8] opacity-70 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00C2A8]" />
                </span>
                <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-bold text-[#00C2A8]">
                  {t.contact.directBadge}
                </span>
              </div>

              <h2 className="mt-5 font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] text-white leading-[1.08] tracking-tight">
                {t.contact.cardTitle}
              </h2>

              <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed">
                {t.contact.cardLead}
              </p>

              <ul className="mt-6 space-y-2.5">
                {t.contact.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5 text-sm text-white/80">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF0055]/18 text-[#FF4D8D]">
                      <Check size={12} aria-hidden="true" />
                    </span>
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              {/* Overlapping real founder portraits */}
              <div className="mt-7 pt-6 border-t border-white/[0.08] flex items-center gap-3.5">
                <div className="flex -space-x-2.5 shrink-0">
                  {FOUNDERS.map((person) => (
                    <div
                      key={person.key}
                      className="h-11 w-11 rounded-full p-[2px]"
                      style={{ backgroundColor: person.accent }}
                    >
                      <Image
                        src={person.avatar}
                        alt={person.realName}
                        className="h-full w-full rounded-full object-cover object-top bg-[#0D0E17]"
                      />
                    </div>
                  ))}
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-white/85 leading-snug">
                    {t.contact.foundersLine}
                  </p>
                  <p className="mt-0.5 font-mono-tech text-[11px] text-white/45">
                    {t.contact.mailDirect}{' '}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-white/75 hover:text-white hover:underline underline-offset-4 inline-flex items-center gap-1"
                    >
                      <Mail size={11} aria-hidden="true" /> {CONTACT_EMAIL}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Ultra-short 10-second callback form */}
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-7 space-y-4"
            >
              <Field id="contact-name" label={t.contact.fields.name}>
                <Input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  invalid={invalid.includes('name')}
                  value={form.name}
                  onChange={update('name')}
                  placeholder={t.contact.placeholders.name}
                />
              </Field>

              <Field id="contact-phone" label={t.contact.fields.phone}>
                <Input
                  id="contact-phone"
                  type="tel"
                  name="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  invalid={invalid.includes('phone')}
                  value={form.phone}
                  onChange={update('phone')}
                  placeholder={t.contact.placeholders.phone}
                />
              </Field>

              <Field id="contact-email" label={t.contact.fields.email}>
                <Input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  invalid={invalid.includes('email')}
                  value={form.email}
                  onChange={update('email')}
                  placeholder={t.contact.placeholders.email}
                />
              </Field>

              {/* Only show a compact optional note if already filled from AI analyzer */}
              {form.message.trim() && (
                <Field id="contact-message" label={t.contact.fields.message}>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={(e) => update('message')(e.target.value)}
                    rows={2}
                    className={cn(INPUT_CLASS, 'resize-y min-h-[4.25rem] text-xs')}
                  />
                </Field>
              )}

              <p role="alert" aria-live="polite" className={cn('font-mono-tech text-xs text-[#FF4D85]', error ? 'block' : 'sr-only')}>
                {error}
              </p>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#FF0055] px-6 py-4 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink disabled:opacity-60 disabled:cursor-wait"
              >
                {status === 'loading' ? (
                  <><Loader2 size={18} className="animate-spin" /> {t.contact.sending}</>
                ) : (
                  <><PhoneCall size={17} aria-hidden="true" /> {t.contact.submit}</>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const INPUT_CLASS =
  'w-full rounded-xl bg-[#07070D]/80 border border-white/12 px-4 py-3.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF0055] transition-colors';
const INVALID_CLASS = 'border-[#FF0055] bg-[#FF0055]/10';

function Field({ id, label, children }) {
  return (
    <div>
      <label htmlFor={id} className="block font-mono-tech text-[11px] uppercase tracking-wider text-white/60 mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}

function Input({ id, value, onChange, invalid, ...rest }) {
  return (
    <input
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-invalid={invalid || undefined}
      className={cn(INPUT_CLASS, invalid && INVALID_CLASS)}
      {...rest}
    />
  );
}
