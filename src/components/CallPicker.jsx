import { useMemo } from 'react';
import { CalendarClock, PhoneCall, Zap, X } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const DAYS_AHEAD = 10;
const FIRST_HOUR = 9;
const LAST_HOUR = 17; // last slot starts at 16:30

export const EMPTY_CALL = { mode: '', day: '', time: '' };

/** True when the visitor has said when they want to be called. */
export function isCallComplete(call) {
  return call.mode === 'asap' || (call.mode === 'pick' && Boolean(call.day && call.time));
}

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

/**
 * When should I call you? Either "as soon as possible" or a working day and a
 * half-hour slot (Dutch time). The studio confirms the moment by e-mail.
 */
export default function CallPicker({ value, onChange }) {
  const { lang, t } = useI18n();
  const c = t.contact.call;
  const days = useMemo(() => nextWorkdays(DAYS_AHEAD), []);
  const locale = lang === 'nl' ? 'nl-NL' : 'en-GB';

  const footnote = () => {
    if (value.mode === 'asap') return c.chosenAsap;
    if (value.mode === 'pick' && value.day && value.time) return c.chosen(formatCall(value, lang));
    if (value.mode === 'pick' && value.day) return c.noTime;
    return c.note;
  };

  const MODES = [
    { key: 'asap', icon: Zap, title: c.asap, desc: c.asapDesc },
    { key: 'pick', icon: CalendarClock, title: c.pick, desc: c.pickDesc },
  ];

  return (
    <div className="rounded-2xl border border-[#FF0055]/30 bg-[#FF0055]/[0.04] p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF0055]/15 text-[#FF4D85]">
            <PhoneCall size={20} />
          </div>
          <div>
            <div className="font-display font-bold text-white">{c.title}</div>
            <p className="text-sm text-white/55">{c.lead}</p>
          </div>
        </div>
        {value.mode && (
          <button
            type="button"
            onClick={() => onChange(EMPTY_CALL)}
            className="self-start inline-flex items-center gap-1 rounded-lg px-2 py-1 font-mono-tech text-xs text-white/50 hover:text-white hover:bg-white/10"
          >
            <X size={14} /> {c.clear}
          </button>
        )}
      </div>

      <div className="mt-4 grid sm:grid-cols-2 gap-3">
        {MODES.map((m) => {
          const Icon = m.icon;
          const active = value.mode === m.key;
          return (
            <button
              key={m.key}
              type="button"
              onClick={() => onChange({ mode: m.key, day: '', time: '' })}
              aria-pressed={active}
              className={cn(
                'flex items-start gap-3 rounded-xl border-2 p-4 text-left transition-colors',
                active ? 'border-[#FF0055] bg-[#FF0055]/15 text-white' : 'border-white/10 bg-white/5 text-white/75 hover:border-white/25'
              )}
            >
              <Icon size={20} className={cn('shrink-0 mt-0.5', active ? 'text-[#FF4D85]' : 'text-white/50')} />
              <span>
                <span className="block font-display font-bold text-white">{m.title}</span>
                <span className="block text-xs text-white/55 mt-0.5">{m.desc}</span>
              </span>
            </button>
          );
        })}
      </div>

      {value.mode === 'pick' && (
        <>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            {days.map((d) => {
              const key = isoDay(d);
              const active = value.day === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onChange({ ...value, day: key, time: value.day === key ? value.time : '' })}
                  aria-pressed={active}
                  className={cn(
                    'shrink-0 w-16 rounded-xl border px-2 py-2 text-center transition-colors',
                    active ? 'border-transparent bg-[#FF0055] text-white' : 'border-white/10 bg-white/5 text-white/75 hover:border-white/25'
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
                      active ? 'border-transparent bg-white text-[#07070D]' : 'border-white/10 bg-white/5 text-white/75 hover:border-white/25'
                    )}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}

      <p className={cn('mt-3 font-mono-tech text-[11px]', isCallComplete(value) ? 'text-[#32CD32]' : 'text-white/40')}>{footnote()}</p>
    </div>
  );
}
