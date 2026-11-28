import { useMemo } from 'react';
import { CalendarClock, X } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const DAYS_AHEAD = 10;
const FIRST_HOUR = 9;
const LAST_HOUR = 17; // last slot starts at 16:30

/** The next working days, starting tomorrow (a call is never same-day). */
function nextWorkdays(count) {
  const days = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) days.push(new Date(d));
  }
  return days;
}

const SLOTS = [];
for (let h = FIRST_HOUR; h < LAST_HOUR; h += 1) {
  SLOTS.push(`${String(h).padStart(2, '0')}:00`, `${String(h).padStart(2, '0')}:30`);
}

const isoDay = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Human label for a requested slot, e.g. "ma 20 okt om 14:00". */
export function formatCall(call, lang) {
  if (!call?.day || !call?.time) return '';
  const [y, m, d] = call.day.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  const label = date.toLocaleDateString(lang === 'nl' ? 'nl-NL' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  return `${label} ${lang === 'nl' ? 'om' : 'at'} ${call.time}`;
}

/** Optional intro-call request: pick a working day and a half-hour slot (Dutch time). */
export default function CallPicker({ value, onChange }) {
  const { lang, t } = useI18n();
  const c = t.contact.call;
  const days = useMemo(() => nextWorkdays(DAYS_AHEAD), []);
  const locale = lang === 'nl' ? 'nl-NL' : 'en-GB';

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF0055]/15 text-[#FF4D85]">
            <CalendarClock size={20} />
          </div>
          <div>
            <div className="font-display font-bold text-white">{c.title}</div>
            <p className="text-sm text-white/60">{c.lead}</p>
          </div>
        </div>
        {value.day && (
          <button
            type="button"
            onClick={() => onChange({ day: '', time: '' })}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-mono-tech text-xs text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X size={14} /> {c.clear}
          </button>
        )}
      </div>

      <div role="group" aria-label={c.title} className="mt-4 flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 [scrollbar-width:thin]">
        {days.map((d) => {
          const key = isoDay(d);
          const active = value.day === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onChange({ day: key, time: value.day === key ? value.time : '' })}
              aria-pressed={active}
              aria-label={d.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' })}
              className={cn(
                'shrink-0 w-16 rounded-xl border px-2 py-2 text-center transition-colors',
                active ? 'border-transparent bg-[#FF0055] text-white' : 'border-white/10 bg-white/5 text-white/75 hover:border-white/25 hover:text-white'
              )}
            >
              <div className="font-mono-tech text-[10px] uppercase">{d.toLocaleDateString(locale, { weekday: 'short' })}</div>
              <div className="font-display font-extrabold text-lg leading-tight">{d.getDate()}</div>
              <div className="font-mono-tech text-[10px] uppercase opacity-70">{d.toLocaleDateString(locale, { month: 'short' })}</div>
            </button>
          );
        })}
      </div>

      {value.day && (
        <div className="mt-3 grid grid-cols-4 sm:grid-cols-8 gap-2">
          {SLOTS.map((s) => {
            const active = value.time === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => onChange({ ...value, time: s })}
                aria-pressed={active}
                className={cn(
                  'rounded-lg border py-2 font-mono-tech text-xs font-bold transition-colors',
                  active ? 'border-transparent bg-white text-[#07070D]' : 'border-white/10 bg-white/5 text-white/75 hover:border-white/25 hover:text-white'
                )}
              >
                {s}
              </button>
            );
          })}
        </div>
      )}

      <p aria-live="polite" className="mt-3 font-mono-tech text-[11px] text-white/55">
        {value.day && value.time ? c.chosen(formatCall(value, lang)) : c.note}
      </p>
    </div>
  );
}
