import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import LanguageToggle from '@/components/LanguageToggle';
import { useI18n } from '@/lib/i18n';
import { LOGO_URL } from '@/lib/site';
import { pick } from '@/lib/work';
import { V2_COPY, V2_TILES } from './copy';
import { loadFont } from './font';
import './v2.css';

const LEAVE_MS = 720; // the cube comes closer
const FADE_MS = 650; // the website appears

/**
 * The opening screen: the cube with its tiles. A click, tap, scroll or key press takes
 * you into the website; picking a tile takes you to that expertise.
 *
 * `onReveal(key)` fires when the website should become visible behind the intro,
 * `onDone()` when the intro can be removed.
 */
export default function Intro({ onReveal, onDone }) {
  const { lang, t } = useI18n();
  const copy = V2_COPY[lang];
  const hostRef = useRef(null);
  const stageRef = useRef(null);
  const leavingRef = useRef(false);
  const timers = useRef([]);
  const [phase, setPhase] = useState('open'); // open, leaving, fading
  const [ready, setReady] = useState(false);
  const [tip, setTip] = useState(null);

  const enter = useCallback(
    (key) => {
      if (leavingRef.current) return;
      leavingRef.current = true;
      setTip(null);
      setPhase('leaving');
      const quick = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !stageRef.current;
      stageRef.current?.setStep({ type: 'enter', index: 0, key });
      timers.current.push(
        window.setTimeout(
          () => {
            setPhase('fading');
            onReveal(key);
            timers.current.push(window.setTimeout(onDone, quick ? 120 : FADE_MS));
          },
          quick ? 0 : LEAVE_MS
        )
      );
    },
    [onReveal, onDone]
  );

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  // The 3D part is downloaded separately, so the text and the button are there at once.
  useEffect(() => {
    let cancelled = false;
    const labels = Object.fromEntries(V2_TILES.map(({ key }) => [key, t.services.items[key]?.tag || (key === 'bot' ? 'Discord' : 'Games')]));
    Promise.all([import('./scene/stage'), loadFont()])
      .then(([{ createStage }]) => {
        if (cancelled || !hostRef.current) return;
        stageRef.current = createStage(hostRef.current, {
          labels,
          tiles: V2_TILES,
          screens: [],
          clickable: V2_TILES.map((tile) => tile.key),
          onHover: (hit) => !leavingRef.current && setTip(hit),
        });
        stageRef.current.setStep({ type: 'hero', index: 0, lift: 0.24 });
        setReady(true);
      })
      .catch((error) => console.warn('3D intro unavailable', error));
    return () => {
      cancelled = true;
      stageRef.current?.dispose();
      stageRef.current = null;
    };
  }, [t]);

  // Scrolling, swiping up or pressing a key also goes in, so nobody can get stuck here.
  useEffect(() => {
    let touchY = null;
    const onWheel = (e) => e.deltaY > 8 && enter();
    const onTouchStart = (e) => {
      touchY = e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      if (touchY !== null && touchY - e.touches[0].clientY > 40) enter();
    };
    const onKey = (e) => {
      // Enter and Space belong to a focused button; the other keys always go in.
      if (['Enter', ' '].includes(e.key) && e.target.closest?.('button,a')) return;
      if (['Enter', ' ', 'Escape', 'ArrowDown', 'PageDown'].includes(e.key)) {
        e.preventDefault();
        enter();
      }
    };
    const onHash = () => enter(); // a link to a section was opened
    window.addEventListener('hashchange', onHash);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKey);
    };
  }, [enter]);

  const onClick = (e) => {
    if (e.target.closest('button,a,[role="group"]')) return;
    enter(stageRef.current?.hitTest(e) || undefined);
  };

  const tipLabel = tip && (t.services.items[tip.key] ? pick(t.services.items[tip.key].title, lang) : tip.key === 'bot' ? 'Discord bots' : 'Games');

  return (
    <div className={`v2 v2-intro is-${phase}${tip ? ' is-over' : ''}`} role="dialog" aria-label="Rubix Studios" onClick={onClick}>
      <div ref={hostRef} className={`v2-intro-stage${ready ? ' is-ready' : ''}`} aria-hidden="true" />
      <div className="v2-intro-top">
        <span className="v2-brand">
          <img src={LOGO_URL} alt="" width="30" height="30" />
          Rubix Studios
        </span>
        <LanguageToggle />
      </div>
      <div className="v2-intro-head">
        <p className="v2-intro-title">
          {copy.heroLine1}
          <br />
          {copy.heroLine2}
        </p>
        <p className="v2-intro-sub">{copy.introSub}</p>
      </div>
      <div className="v2-intro-foot">
        <button type="button" className="v2-button" onClick={() => enter()}>
          {copy.introCta} <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
      {tip && (
        <span className="v2-intro-tip" style={{ transform: `translate(${tip.x + 18}px, ${tip.y - 14}px)` }} aria-hidden="true">
          {tipLabel}
        </span>
      )}
    </div>
  );
}
