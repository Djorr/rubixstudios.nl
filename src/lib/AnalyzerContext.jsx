import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { IDEA_MIN, analyzeIdea, isCached } from '@/lib/analyzer';
import { useI18n } from '@/lib/i18n';
import { getJourneySnapshot, trackAiHandoff, trackAiResult, trackAiStart } from '@/lib/journey';
import { IDEA_EVENT, IDEA_STORAGE_KEY, SERVICE_FOR_EXPERTISE } from '@/lib/site';

const AnalyzerContext = createContext(null);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function splitName(fullName) {
  const clean = String(fullName || '').trim();
  const idx = clean.indexOf(' ');
  if (idx === -1) return { first_name: clean, last_name: '' };
  return { first_name: clean.slice(0, idx), last_name: clean.slice(idx + 1).trim() };
}

/**
 * Shared state for the Rubix AI Idea Analyzer across the Hero,
 * the floating bottom-right dock, and the dedicated /analyse result page.
 * Requires visitor's name + phone number before running the analysis,
 * then notifies the Discord lead channel automatically with full journey context.
 */
export function AnalyzerProvider({ children }) {
  const { t, lang } = useI18n();
  const [kind, setKind] = useState('business');
  const [idea, setIdea] = useState('');
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  // idle | loading | result | offtopic | error | limit
  const [phase, setPhase] = useState('idle');
  const [result, setResult] = useState(null);
  const [step, setStep] = useState(0);
  // '' | 'tooShort' | 'missingContact'
  const [validationError, setValidationError] = useState('');
  const [heroInView, setHeroInView] = useState(true);
  const [resultViewed, setResultViewed] = useState(false);

  const runRef = useRef(0);
  const lastRef = useRef(null);

  // Walk through loading steps while the AI is working
  useEffect(() => {
    if (phase !== 'loading') return undefined;
    setStep(0);
    const timers = [setTimeout(() => setStep(1), 650), setTimeout(() => setStep(2), 1300)];
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  const notifyAiLead = useCallback(async ({ name, phone, text, data, currentLang }) => {
    try {
      const { first_name, last_name } = splitName(name);
      const found = data?.onTopic && Array.isArray(data.solutions) ? data.solutions : [];
      const services = [...new Set(found.map((s) => SERVICE_FOR_EXPERTISE[s.expertise]).filter(Boolean))];
      const lead = {
        name: name.trim(),
        first_name,
        last_name: last_name || '-',
        phone: phone.trim(),
        email: '',
        message: text,
        services,
      };
      const journey = getJourneySnapshot(currentLang);

      // Best-effort store + Discord webhook notification
      await Promise.all([
        base44.entities.Lead.create({
          first_name: lead.first_name,
          last_name: lead.last_name,
          phone: lead.phone,
          message: lead.message || 'AI-analyse gestart',
          services: lead.services,
        }).catch(() => null),
        fetch('/api/discord-lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lead, journey }),
        }).catch(() => null),
      ]);
    } catch {
      // Never block the AI result UI if webhook fails
    }
  }, []);

  const analyse = useCallback(
    async (input, { sendLead = true } = {}) => {
      runRef.current += 1;
      const run = runRef.current;
      lastRef.current = input;
      setResult(null);
      setResultViewed(false);
      setPhase('loading');
      trackAiStart(input);
      try {
        const [data] = await Promise.all([analyzeIdea(input), wait(isCached(input) ? 500 : 1900)]);
        if (run !== runRef.current) return;
        setResult(data);
        const nextPhase = data.onTopic ? 'result' : 'offtopic';
        setPhase(nextPhase);
        trackAiResult({
          status: nextPhase,
          summary: data.summary,
          solutions: data.solutions,
          firstStep: data.firstStep,
        });
        if (sendLead && input.name && input.phone) {
          notifyAiLead({
            name: input.name,
            phone: input.phone,
            text: input.text,
            data,
            currentLang: input.lang,
          });
        }
      } catch (err) {
        if (run !== runRef.current) return;
        const errPhase = err?.message === 'limit' ? 'limit' : 'error';
        setPhase(errPhase);
        trackAiResult({ status: errPhase });
      }
    },
    [notifyAiLead]
  );

  // Re-run in the newly selected language if visitor switches NL <-> EN (without re-sending Discord lead)
  useEffect(() => {
    const last = lastRef.current;
    if (!last || last.lang === lang) return;
    if (phase === 'loading' || phase === 'result' || phase === 'offtopic') {
      analyse({ ...last, lang }, { sendLead: false });
    }
  }, [lang]);

  const submit = useCallback(
    (e) => {
      e?.preventDefault();
      if (phase === 'loading') return false;
      const text = idea.trim();
      const name = leadName.trim();
      const phone = leadPhone.trim();

      if (text.length < IDEA_MIN) {
        setValidationError('tooShort');
        return false;
      }
      if (!name || !phone) {
        setValidationError('missingContact');
        return false;
      }

      setValidationError('');
      analyse({ text, kind, lang, name, phone }, { sendLead: true });
      return true;
    },
    [phase, idea, leadName, leadPhone, kind, lang, analyse]
  );

  const reset = useCallback((clear = false) => {
    lastRef.current = null;
    runRef.current += 1;
    if (clear) setIdea('');
    setResult(null);
    setResultViewed(false);
    setValidationError('');
    setPhase('idle');
  }, []);

  const handoffToContact = useCallback(() => {
    trackAiHandoff();
    const text = idea.trim();
    const found = phase === 'result' && result ? result.solutions : [];
    const titles = found.map((s) => s.title).join(', ');
    const detail = {
      name: leadName.trim(),
      phone: leadPhone.trim(),
      message: titles ? `${text}\n\n${t.hero.analysis.handoff(titles)}` : text,
      services: [...new Set(found.map((s) => SERVICE_FOR_EXPERTISE[s.expertise]))],
    };
    try {
      window.sessionStorage.setItem(IDEA_STORAGE_KEY, JSON.stringify(detail));
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new CustomEvent(IDEA_EVENT, { detail }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, [idea, leadName, leadPhone, phase, result, t.hero.analysis]);

  return (
    <AnalyzerContext.Provider
      value={{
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
        tooShort: validationError === 'tooShort',
        missingContact: validationError === 'missingContact',
        loading: phase === 'loading',
        heroInView,
        setHeroInView,
        resultViewed,
        setResultViewed,
        submit,
        reset,
        handoffToContact,
      }}
    >
      {children}
    </AnalyzerContext.Provider>
  );
}

export function useAnalyzer() {
  const ctx = useContext(AnalyzerContext);
  if (!ctx) throw new Error('useAnalyzer must be used inside AnalyzerProvider');
  return ctx;
}
