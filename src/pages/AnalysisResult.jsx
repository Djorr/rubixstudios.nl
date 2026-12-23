import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUp,
  Bot,
  Check,
  Clapperboard,
  Globe,
  Loader2,
  Megaphone,
  Palette,
  PhoneCall,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import { base44 } from '@/api/base44Client';
import Footer from '@/components/Footer';
import RubixNav from '@/components/RubixNav';
import Seo from '@/components/Seo';
import { IDEA_MAX } from '@/lib/analyzer';
import { useAnalyzer } from '@/lib/AnalyzerContext';
import { EXPERTISES } from '@/lib/cube';
import { useI18n } from '@/lib/i18n';
import { getJourneySnapshot, trackAiHandoff, trackEvent } from '@/lib/journey';
import { LEAD_INBOX, SERVICE_FOR_EXPERTISE } from '@/lib/site';
import { cn } from '@/lib/utils';

const ICONS = { branding: Palette, web: Globe, software: Zap, marketing: Megaphone, content: Clapperboard, ai: Bot };
const COLORS = Object.fromEntries(EXPERTISES.map((e) => [e.key, e.color]));
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function splitName(fullName) {
  const clean = String(fullName || '').trim();
  const idx = clean.indexOf(' ');
  if (idx === -1) return { first_name: clean, last_name: '' };
  return { first_name: clean.slice(0, idx), last_name: clean.slice(idx + 1).trim() };
}

/**
 * Dedicated /analyse page where visitors view their completed Rubix AI analysis
 * and can immediately leave their name + phone number to get called back.
 */
export default function AnalysisResult() {
  const { t, lang } = useI18n();
  const p = t.analysisPage;
  const h = t.hero;
  const a = h.analysis;

  const {
    kind,
    setKind,
    idea,
    setIdea,
    leadName,
    setLeadName,
    leadPhone,
    setLeadPhone,
    phase,
    result,
    step,
    validationError,
    setValidationError,
    tooShort,
    missingContact,
    loading,
    setResultViewed,
    submit,
    reset,
  } = useAnalyzer();

  const [form, setForm] = useState(() => ({ name: leadName || '', phone: leadPhone || '', email: '' }));
  const [cbStatus, setCbStatus] = useState('idle'); // idle | loading | success | error
  const [cbError, setCbError] = useState('');

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      name: prev.name || leadName || '',
      phone: prev.phone || leadPhone || '',
    }));
  }, [leadName, leadPhone]);

  useEffect(() => {
    setResultViewed(true);
    trackEvent('AI-analyse pagina (/analyse) geopend');
  }, [setResultViewed]);

  const onCallbackSubmit = async (e) => {
    e.preventDefault();
    setCbError('');
    if (!form.name.trim() || !form.phone.trim()) {
      setCbError(t.contact.errorRequired);
      return;
    }
    const cleanEmail = form.email.trim();
    if (cleanEmail && !EMAIL_RE.test(cleanEmail)) {
      setCbError(t.contact.errorEmail);
      return;
    }

    setCbStatus('loading');
    try {
      trackAiHandoff();
      trackEvent('Terugbelverzoek verstuurd vanaf /analyse pagina');

      const { first_name, last_name } = splitName(form.name);
      const found = phase === 'result' && result ? result.solutions : [];
      const titles = found.map((s) => s.title).join(', ');
      const services = [...new Set(found.map((s) => SERVICE_FOR_EXPERTISE[s.expertise]).filter(Boolean))];
      const message = titles ? `${idea.trim()}\n\n${a.handoff(titles)}` : idea.trim();

      const lead = {
        name: form.name.trim(),
        first_name,
        last_name: last_name || '-',
        phone: form.phone.trim(),
        email: cleanEmail,
        message,
        services,
      };
      const journey = getJourneySnapshot(lang);

      let stored = false;
      try {
        await base44.entities.Lead.create({
          first_name: lead.first_name,
          last_name: lead.last_name,
          phone: lead.phone,
          ...(lead.email ? { email: lead.email } : {}),
          message: lead.message || 'Terugbelverzoek vanaf AI-analyse pagina.',
          services: lead.services,
        });
        stored = true;
      } catch (err) {
        if (!import.meta.env.DEV) throw err;
      }

      // Send both e-mail (best-effort) & Discord webhook
      const [, discordRes] = await Promise.all([
        base44.integrations.Core.SendEmail({
          to: LEAD_INBOX,
          from_name: 'Rubix Studios AI-analyse',
          subject: `Terugbelverzoek na AI-analyse: ${lead.name} (${lead.phone})`,
          body: [
            `Naam: ${lead.name}`,
            `Telefoon: ${lead.phone}`,
            `E-mail: ${lead.email || '-'}`,
            `Diensten: ${lead.services.join(', ') || '-'}`,
            '',
            lead.message,
          ].join('\n'),
        }).catch(() => null),
        fetch('/api/discord-lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lead, journey }),
        })
          .then((r) => r.ok)
          .catch(() => false),
      ]);

      if (!stored && !discordRes) throw new Error('Lead submission failed');
      setCbStatus('success');
    } catch {
      setCbError(t.contact.errorGeneric);
      setCbStatus('error');
    }
  };

  return (
    <div className="relative min-h-screen bg-ink text-white overflow-x-clip flex flex-col">
      <Seo titleKey="home" path="/analyse" />
      <RubixNav />

      <main id="main" className="relative z-10 flex-1 pt-28 sm:pt-32 pb-20 sm:pb-28">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 70% 42% at 50% 0%, rgba(0, 194, 168, 0.14), transparent 70%), radial-gradient(ellipse 48% 35% at 85% 20%, rgba(255, 0, 85, 0.08), transparent 70%)',
          }}
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono-tech text-xs text-white/55 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{p.backHome}</span>
          </Link>

          <div className="mt-5 max-w-3xl">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#00C2A8]">
              {p.eyebrow}
            </span>
            <h1 className="mt-3 font-display font-bold text-3xl sm:text-5xl text-white leading-[1.08] tracking-tight">
              {p.titleBefore}
              <span className="text-gradient-rubix">{p.titleHighlight}</span>
            </h1>
          </div>

          {/* Loading state if visitor jumped here while still running */}
          {loading && (
            <div className="mt-10 max-w-2xl rounded-3xl card-dark metal-rim p-6 sm:p-8">
              <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-white/60 flex items-center gap-2">
                <Sparkles size={14} className="text-[#FF0055]" aria-hidden="true" />
                {a.label}
              </p>
              <ul className="mt-5 space-y-3.5">
                {a.steps.map((label, i) => (
                  <li
                    key={label}
                    className={cn(
                      'flex items-center gap-3 text-sm sm:text-base transition-colors',
                      i <= step ? 'text-white' : 'text-white/35'
                    )}
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5">
                      {i < step && <Check size={13} className="text-[#32CD32]" aria-hidden="true" />}
                      {i === step && <Loader2 size={13} className="animate-spin text-[#1E90FF]" aria-hidden="true" />}
                      {i > step && <span className="h-1.5 w-1.5 rounded-full bg-white/25" aria-hidden="true" />}
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Completed AI Analysis + Direct Callback Column */}
          {!loading && (phase === 'result' || phase === 'offtopic') && result && (
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 lg:gap-8 items-start">
              {/* Left: Full AI Analysis */}
              <div className="rounded-3xl card-dark metal-rim p-6 sm:p-8">
                {idea.trim() && (
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 mb-6">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white/45">
                      {p.yourInputLabel}
                    </div>
                    <p className="mt-1.5 text-sm sm:text-base text-white/85 leading-relaxed">
                      “{idea.trim()}”
                    </p>
                  </div>
                )}

                <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/45">
                  {a.summaryLabel}
                </h2>
                <p className="mt-2 text-lg sm:text-xl font-semibold leading-snug text-white">
                  {result.summary}
                </p>

                {phase === 'result' && Array.isArray(result.solutions) && result.solutions.length > 0 && (
                  <>
                    <h2 className="mt-7 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/45">
                      {a.solutionsLabel}
                    </h2>
                    <ul className="mt-3.5 space-y-3.5">
                      {result.solutions.map((s, i) => {
                        const Icon = ICONS[s.expertise] || Sparkles;
                        const color = COLORS[s.expertise] || '#FF0055';
                        return (
                          <motion.li
                            key={`${s.expertise}-${s.title}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: i * 0.08 }}
                            className="flex gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                            style={{ borderLeftColor: color, borderLeftWidth: 3 }}
                          >
                            <span
                              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                              style={{ backgroundColor: `${color}22`, color }}
                            >
                              <Icon size={19} aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em]" style={{ color }}>
                                {t.services.items[s.expertise]?.title || s.expertise}
                              </p>
                              <h3 className="mt-0.5 font-display text-base sm:text-lg font-bold text-white">
                                {s.title}
                              </h3>
                              <p className="mt-1 text-sm leading-relaxed text-white/65">{s.description}</p>
                            </div>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </>
                )}

                {result.firstStep && (
                  <>
                    <h2 className="mt-7 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/45">
                      {a.firstStepLabel}
                    </h2>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-white/85">{result.firstStep}</p>
                  </>
                )}

                <div className="mt-7 pt-5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-white/45 max-w-md">{a.disclaimer}</p>
                  <button
                    type="button"
                    onClick={() => reset(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-mono-tech text-xs font-semibold text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    <span>{a.again}</span>
                  </button>
                </div>
              </div>

              {/* Right: Direct Callback Card (Name + Phone + optional Email) */}
              <div className="lg:sticky lg:top-28 rounded-3xl card-dark metal-rim p-6 sm:p-7">
                {cbStatus === 'success' ? (
                  <div className="text-center py-6">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#16A34A] text-white glow-green">
                      <Check size={32} />
                    </div>
                    <h2 className="mt-5 font-display text-2xl font-bold text-white">
                      {p.callbackSuccessTitle}
                    </h2>
                    <p className="mt-2.5 text-sm text-white/65 leading-relaxed">
                      {p.callbackSuccessBody(splitName(form.name).first_name || form.name, form.phone)}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#00C2A8]/35 bg-[#00C2A8]/12 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] font-bold text-[#00C2A8]">
                      <PhoneCall size={12} aria-hidden="true" />
                      <span>Direct contact</span>
                    </div>
                    <h2 className="mt-3.5 font-display text-2xl font-bold text-white leading-tight">
                      {p.callbackTitle}
                    </h2>
                    <p className="mt-2 text-sm text-white/60 leading-relaxed">{p.callbackLead}</p>

                    <form onSubmit={onCallbackSubmit} noValidate className="mt-5 space-y-3.5">
                      <div>
                        <label htmlFor="analysis-name" className="block font-mono-tech text-[11px] uppercase tracking-wider text-white/60 mb-1.5">
                          {t.contact.fields.name}
                        </label>
                        <input
                          id="analysis-name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                          placeholder={t.contact.placeholders.name}
                          className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF0055]"
                        />
                      </div>

                      <div>
                        <label htmlFor="analysis-phone" className="block font-mono-tech text-[11px] uppercase tracking-wider text-white/60 mb-1.5">
                          {t.contact.fields.phone}
                        </label>
                        <input
                          id="analysis-phone"
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          value={form.phone}
                          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                          placeholder={t.contact.placeholders.phone}
                          className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF0055]"
                        />
                      </div>

                      <div>
                        <label htmlFor="analysis-email" className="block font-mono-tech text-[11px] uppercase tracking-wider text-white/60 mb-1.5">
                          {t.contact.fields.email}
                        </label>
                        <input
                          id="analysis-email"
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          placeholder={t.contact.placeholders.email}
                          className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF0055]"
                        />
                      </div>

                      {cbError && (
                        <p role="alert" className="font-mono-tech text-xs text-[#FF4D85]">
                          {cbError}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={cbStatus === 'loading'}
                        className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF0055] px-5 py-3.5 font-mono-tech text-xs font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink disabled:opacity-60"
                      >
                        {cbStatus === 'loading' ? (
                          <><Loader2 size={15} className="animate-spin" /> {t.contact.sending}</>
                        ) : (
                          <><PhoneCall size={15} aria-hidden="true" /> {t.contact.submit}</>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Empty / Error state: allow starting a fresh analysis right here */}
          {!loading && phase !== 'result' && phase !== 'offtopic' && (
            <div className="mt-10 max-w-2xl rounded-3xl card-dark metal-rim p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-white">{p.emptyTitle}</h2>
              <p className="mt-2 text-sm sm:text-base text-white/60">{p.emptyLead}</p>

              <form onSubmit={submit} className="mt-5">
                <div className="flex gap-2 mb-3">
                  {['business', 'idea'].map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setKind(k)}
                      aria-pressed={kind === k}
                      className={cn(
                        'rounded-full px-4 py-2 font-mono-tech text-xs font-semibold transition-colors',
                        kind === k
                          ? 'bg-white text-[#07070D]'
                          : 'border border-white/10 bg-white/[0.04] text-white/60 hover:text-white'
                      )}
                    >
                      {h.prompt.kinds[k]}
                    </button>
                  ))}
                </div>
                <textarea
                  value={idea}
                  onChange={(e) => {
                    setIdea(e.target.value);
                    if (validationError === 'tooShort') setValidationError('');
                  }}
                  rows={3}
                  maxLength={IDEA_MAX}
                  placeholder={h.prompt.examples[kind][0]}
                  className="block w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm sm:text-base text-white placeholder-white/35 focus:border-[#FF0055] focus:outline-none"
                />
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={leadName}
                    onChange={(e) => {
                      setLeadName(e.target.value);
                      if (missingContact) setValidationError('');
                    }}
                    placeholder={h.prompt.namePlaceholder}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-[#FF0055] focus:outline-none"
                  />
                  <input
                    type="tel"
                    name="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={leadPhone}
                    onChange={(e) => {
                      setLeadPhone(e.target.value);
                      if (missingContact) setValidationError('');
                    }}
                    placeholder={h.prompt.phonePlaceholder}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-[#FF0055] focus:outline-none"
                  />
                </div>
                {validationError && (
                  <p role="alert" className="mt-2 font-mono-tech text-xs text-[#FF6B9A]">
                    {tooShort ? h.prompt.tooShort : h.prompt.missingContact}
                  </p>
                )}
                <button
                  type="submit"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#FF0055] px-6 py-3 font-mono-tech text-xs font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
                >
                  <Sparkles size={14} aria-hidden="true" />
                  <span>{h.prompt.send}</span>
                  <ArrowUp size={14} aria-hidden="true" />
                </button>
              </form>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
