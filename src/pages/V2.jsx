import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import LanguageToggle from '@/components/LanguageToggle';
import { V2_COPY, V2_TILES, V2_WORK } from '@/components/v2/copy';
import { HeroPanel, ProcessPanel, ServicePanel, StartPanel, WorkPanel } from '@/components/v2/Panels';
import { createStage } from '@/components/v2/scene/stage';
import { EXPERTISES } from '@/lib/cube';
import { useI18n } from '@/lib/i18n';
import { LOGO_URL } from '@/lib/site';
import { PROJECTS, pick } from '@/lib/work';
import '@/components/v2/v2.css';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Urbanist:wght@200;300;400;500;600;700&display=swap';

/** Loads the page's own typeface once; resolves when it can be drawn on a canvas. */
function loadFont() {
  let link = document.querySelector(`link[href="${FONT_URL}"]`);
  const loaded = new Promise((resolve) => {
    if (link) return resolve();
    link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_URL;
    link.onload = resolve;
    link.onerror = resolve;
    document.head.appendChild(link);
    return undefined;
  });
  const timeout = new Promise((resolve) => window.setTimeout(resolve, 1500));
  return Promise.race([loaded.then(() => document.fonts?.load('500 38px Urbanist')).catch(() => {}), timeout]);
}

/** /v2 is a preview: keep it out of search results and restore the tags on leaving. */
function usePreviewMeta(title) {
  useEffect(() => {
    const previous = document.title;
    const robots = document.head.querySelector('meta[name="robots"]');
    const before = robots?.getAttribute('content');
    document.title = title;
    robots?.setAttribute('content', 'noindex, nofollow');
    document.body.classList.add('v2-body');
    return () => {
      document.title = previous;
      if (before) robots.setAttribute('content', before);
      document.body.classList.remove('v2-body');
    };
  }, [title]);
}

export default function V2() {
  const { lang, t } = useI18n();
  const copy = V2_COPY[lang];
  const reduced = useReducedMotion();
  usePreviewMeta(copy.seoTitle);

  const projects = useMemo(() => V2_WORK.map((key) => PROJECTS.find((p) => p.key === key)).filter(Boolean), []);
  const steps = useMemo(
    () => [
      { id: 'hero', type: 'hero', index: 0 },
      ...EXPERTISES.map((_, i) => ({ id: `service-${i}`, type: 'service', index: i })),
      ...projects.map((_, i) => ({ id: `work-${i}`, type: 'work', index: i })),
      ...[0, 1, 2, 3].map((i) => ({ id: `process-${i}`, type: 'process', index: i })),
      { id: 'start', type: 'start', index: 0 },
    ],
    [projects]
  );

  const [active, setActive] = useState(0);
  const [tip, setTip] = useState(null);
  const [webgl, setWebgl] = useState(true);
  const hostRef = useRef(null);
  const stageRef = useRef(null);
  const sectionsRef = useRef([]);
  const progressRef = useRef(null);
  const cursorRef = useRef(null);
  const activeRef = useRef(0);
  const step = steps[active];

  const goTo = useCallback(
    (id) => document.getElementById(`v2-${id}`)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }),
    [reduced]
  );

  // The step is the section closest to the middle of the screen.
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const middle = window.innerHeight / 2;
      let best = 0;
      let distance = Infinity;
      sectionsRef.current.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const d = Math.abs(rect.top + rect.height / 2 - middle);
        if (d < distance) {
          distance = d;
          best = i;
        }
      });
      activeRef.current = best;
      setActive(best);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // The 3D stage. Rebuilt when the language changes, because the tile names are drawn into it.
  useEffect(() => {
    let cancelled = false;
    const labels = Object.fromEntries(V2_TILES.map(({ key }) => [key, t.services.items[key]?.tag || (key === 'bot' ? 'Discord' : 'Games')]));
    loadFont().then(() => {
      if (cancelled || !hostRef.current) return;
      try {
        stageRef.current = createStage(hostRef.current, {
          labels,
          tiles: V2_TILES,
          screens: projects.map((p) => ({ src: p.images[0].src, color: p.color })),
          onHover: setTip,
          onSelect: (key) => goTo(`service-${EXPERTISES.findIndex((e) => e.key === key)}`),
        });
        stageRef.current.setStep(steps[activeRef.current]);
      } catch (error) {
        console.warn('3D stage unavailable', error);
        setWebgl(false);
      }
    });
    return () => {
      cancelled = true;
      stageRef.current?.dispose();
      stageRef.current = null;
    };
  }, [t, projects, steps, goTo]);

  useEffect(() => {
    stageRef.current?.setStep(step);
    setTip(null);
  }, [step]);

  // A small ring that trails the mouse.
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const onMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        cursorRef.current.style.opacity = '1';
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const colour = step.type === 'service' ? V2_TILES.find((tile) => tile.key === EXPERTISES[step.index].key).color : undefined;
  const nav = [
    ['services', 'service-0', 'service'],
    ['work', 'work-0', 'work'],
    ['process', 'process-0', 'process'],
    ['start', 'start', 'start'],
  ];

  const panel = {
    hero: <HeroPanel copy={copy} />,
    service: <ServicePanel copy={copy} t={t} index={step.index} color={colour} goTo={goTo} />,
    work: <WorkPanel copy={copy} lang={lang} projects={projects} index={step.index} goTo={goTo} />,
    process: <ProcessPanel copy={copy} t={t} index={step.index} goTo={goTo} />,
    start: <StartPanel copy={copy} t={t} />,
  }[step.type];
  // The process chapter stays mounted between its steps, so only its text changes.
  const panelKey = step.type === 'process' ? 'process' : `${step.id}-${lang}`;

  return (
    <div className="v2">
      <div ref={hostRef} className={`v2-stage${webgl ? '' : ' is-flat'}`} aria-hidden="true" />
      <div className="v2-shade" data-step={step.type} aria-hidden="true" />

      <header className="v2-nav">
        <span ref={progressRef} className="v2-progress" aria-hidden="true" />
        <button type="button" className="v2-brand" onClick={() => goTo('hero')}>
          <img src={LOGO_URL} alt="" width="30" height="30" />
          Rubix Studios
        </button>
        <nav aria-label="Menu">
          {nav.map(([key, id, type]) => (
            <button key={key} type="button" className={step.type === type ? 'is-on' : ''} onClick={() => goTo(id)}>
              {copy.nav[key]}
            </button>
          ))}
        </nav>
        <div className="v2-nav-end">
          <LanguageToggle />
          <Link to="/#contact" className="v2-pill">
            {t.nav.cta}
          </Link>
        </div>
      </header>

      <main id="main" className="v2-layer">
        <AnimatePresence initial={false}>
          <motion.div
            key={panelKey}
            className="v2-panel"
            initial={reduced ? false : { opacity: 0, y: 34, filter: 'blur(14px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -34, filter: 'blur(14px)' }}
            transition={{ duration: reduced ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {panel}
          </motion.div>
        </AnimatePresence>
      </main>

      <div className="v2-track" aria-hidden="true">
        {steps.map((s, i) => (
          <section
            key={s.id}
            id={`v2-${s.id}`}
            ref={(el) => {
              sectionsRef.current[i] = el;
            }}
          />
        ))}
      </div>

      <div ref={cursorRef} className={`v2-cursor${tip ? ' is-over' : ''}`} aria-hidden="true">
        <i />
        {tip && (
          <span>
            <b>{copy.tap}</b>
            {pick(t.services.items[tip.key].title, lang)}
          </span>
        )}
      </div>
    </div>
  );
}
