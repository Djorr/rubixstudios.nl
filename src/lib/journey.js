/**
 * Lightweight session-only visitor journey tracker for rubixstudios.nl.
 * Records the path a visitor took (pages, intro, interactive story, AI analyzer,
 * handoff to contact) so the studio gets full context in Discord when a lead submits.
 */

const STORAGE_KEY = 'rubix_visitor_journey_v1';
const MAX_PAGES = 20;
const MAX_EVENTS = 25;

function detectDevice() {
  if (typeof window === 'undefined') return 'Onbekend';
  const w = window.innerWidth;
  const type = w < 768 ? 'Mobiel' : w < 1024 ? 'Tablet' : 'Desktop';
  return `${type} (${w}×${window.innerHeight})`;
}

function readUtm() {
  if (typeof window === 'undefined') return {};
  try {
    const params = new URLSearchParams(window.location.search);
    const out = {};
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
      const v = params.get(k);
      if (v) out[k] = v.slice(0, 80);
    }
    return out;
  } catch {
    return {};
  }
}

function cleanReferrer() {
  if (typeof document === 'undefined' || !document.referrer) return 'Direct';
  try {
    const url = new URL(document.referrer);
    if (url.hostname === window.location.hostname) return 'Direct';
    return url.hostname;
  } catch {
    return document.referrer.slice(0, 80);
  }
}

function createFreshJourney() {
  const path = typeof window !== 'undefined' ? window.location.pathname : '/';
  return {
    startedAt: Date.now(),
    landingPath: path,
    referrer: cleanReferrer(),
    utm: readUtm(),
    device: detectDevice(),
    pages: [path],
    events: [],
    intro: {
      status: 'not_shown', // 'not_shown' | 'completed' | 'skipped'
      replayed: false,
    },
    ai: {
      used: false,
      kind: null, // 'business' | 'idea'
      prompt: '',
      status: null, // 'result' | 'offtopic' | 'error' | 'limit'
      summary: '',
      solutions: [],
      firstStep: '',
      handoffClicked: false,
    },
  };
}

function load() {
  if (typeof window === 'undefined') return createFreshJourney();
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.startedAt) return parsed;
    }
  } catch {
    // Private browsing or disabled storage
  }
  const fresh = createFreshJourney();
  save(fresh);
  return fresh;
}

function save(data) {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

function pushEvent(data, label) {
  const entry = {
    t: Math.max(0, Math.round((Date.now() - data.startedAt) / 1000)),
    label,
  };
  const last = data.events[data.events.length - 1];
  if (last && last.label === label) return;
  data.events = [...data.events.slice(-(MAX_EVENTS - 1)), entry];
}

export function trackPageView(pathname) {
  const data = load();
  const clean = pathname || '/';
  if (data.pages[data.pages.length - 1] !== clean) {
    data.pages = [...data.pages.slice(-(MAX_PAGES - 1)), clean];
    pushEvent(data, `Pagina bezocht: ${clean}`);
    save(data);
  }
}

export function trackEvent(label) {
  if (!label) return;
  const data = load();
  pushEvent(data, label);
  save(data);
}

export function trackIntro(status) {
  const data = load();
  if (status === 'replayed') {
    data.intro.replayed = true;
    pushEvent(data, 'Intro opnieuw afgespeeld');
  } else {
    data.intro.status = status;
    pushEvent(data, status === 'completed' ? 'Intro volledig bekeken' : 'Intro overgeslagen');
  }
  save(data);
}

export function trackAiStart({ text, kind }) {
  const data = load();
  data.ai.used = true;
  data.ai.kind = kind || null;
  data.ai.prompt = String(text || '').slice(0, 600);
  data.ai.status = 'loading';
  pushEvent(data, `AI-analyse gestart (${kind === 'idea' ? 'Nieuw idee' : 'Mijn bedrijf'})`);
  save(data);
}

export function trackAiResult({ status, summary, solutions, firstStep }) {
  const data = load();
  data.ai.used = true;
  data.ai.status = status;
  if (summary) data.ai.summary = String(summary).slice(0, 450);
  if (Array.isArray(solutions)) {
    data.ai.solutions = solutions.map((s) => `${s.expertise}: ${s.title}`).slice(0, 6);
  }
  if (firstStep) data.ai.firstStep = String(firstStep).slice(0, 300);
  pushEvent(
    data,
    status === 'result'
      ? `AI-analyse afgerond (${data.ai.solutions.length} voorstellen)`
      : `AI-analyse status: ${status}`
  );
  save(data);
}

export function trackAiHandoff() {
  const data = load();
  data.ai.used = true;
  data.ai.handoffClicked = true;
  pushEvent(data, 'Via AI-knop doorgeklikt naar contactformulier');
  save(data);
}

/** Returns a complete snapshot ready to attach to the Discord lead webhook. */
export function getJourneySnapshot(lang = 'nl') {
  const data = load();
  const durationSec = Math.max(1, Math.round((Date.now() - data.startedAt) / 1000));
  return {
    ...data,
    lang,
    durationSec,
    device: detectDevice(),
    submittedAt: new Date().toISOString(),
  };
}
