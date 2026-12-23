import { EXPERTISES } from '@/lib/cube';

/** Shortest and longest text the analyser accepts. */
export const IDEA_MIN = 12;
export const IDEA_MAX = 600;

const DAILY_LIMIT = 8;
const LIMIT_KEY = 'rubix-analyses';
const KEYS = EXPERTISES.map((e) => e.key);

/** A soft per-browser cap, so one visitor cannot run up the AI bill by accident. */
function underLimit() {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const raw = JSON.parse(window.localStorage.getItem(LIMIT_KEY) || '{}');
    const count = raw.day === today ? raw.count || 0 : 0;
    if (count >= DAILY_LIMIT) return false;
    window.localStorage.setItem(LIMIT_KEY, JSON.stringify({ day: today, count: count + 1 }));
  } catch {
    // No storage: allow it.
  }
  return true;
}

/** Answers of this visit, so switching language back and forth does not ask (or count) twice. */
const cache = new Map();
const cacheKey = ({ text, kind, lang }) => `${lang}|${kind}|${text.trim()}`;
export const isCached = (args) => cache.has(cacheKey(args));

const clean = (v, max) => String(v ?? '').replace(/[–—]/g, ',').trim().slice(0, max);

/**
 * Calls our Vercel Serverless Function POST /api/analyze-idea.
 * Resolves to { onTopic, summary, solutions: [{ expertise, title, description }], firstStep }.
 */
export async function analyzeIdea({ text, kind, lang }) {
  const key = cacheKey({ text, kind, lang });
  if (cache.has(key)) return cache.get(key);
  if (!underLimit()) throw new Error('limit');

  const res = await fetch('/api/analyze-idea', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: text.slice(0, IDEA_MAX),
      kind,
      lang,
    }),
  });
  if (!res.ok) throw new Error(`analyze-${res.status}`);

  const data = await res.json();
  const solutions = (Array.isArray(data?.solutions) ? data.solutions : [])
    .filter((s) => KEYS.includes(s?.expertise) && s.title && s.description)
    .slice(0, 3)
    .map((s) => ({
      expertise: s.expertise,
      title: clean(s.title, 80),
      description: clean(s.description, 400),
    }));
  const summary = clean(data?.summary, 400);
  if (!summary) throw new Error('empty');

  const out = {
    onTopic: Boolean(data?.onTopic) && solutions.length > 0,
    summary,
    solutions,
    firstStep: clean(data?.firstStep, 300),
  };
  cache.set(key, out);
  return out;
}
