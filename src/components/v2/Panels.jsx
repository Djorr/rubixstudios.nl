/** The text layer of /v2: one panel per chapter, crossfading while the 3D stage moves. */
import { useEffect, useState } from 'react';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { pick } from '@/lib/work';
import { EXPERTISES } from '@/lib/cube';
import { CONTACT_EMAIL, IDEA_STORAGE_KEY, SERVICE_FOR_EXPERTISE } from '@/lib/site';
import { V2_STATS } from './copy';

/** A value like "60K+" whose digits roll into place. */
function Rolling({ value }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 60);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <span className="v2-roll" aria-label={value}>
      {[...value].map((char, i) =>
        /\d/.test(char) ? (
          <span key={i} className="v2-roll-digit" aria-hidden="true">
            <span style={{ transform: `translateY(${ready ? -Number(char) : 0}em)`, transitionDelay: `${i * 70}ms` }}>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden="true">
            {char === ' ' ? ' ' : char}
          </span>
        )
      )}
    </span>
  );
}

export function HeroPanel({ copy }) {
  return (
    <div className="v2-hero">
      <h1>
        {copy.heroLine1}
        <br />
        {copy.heroLine2}
      </h1>
      <p>{copy.heroSub}</p>
      <span className="v2-scroll">{copy.scroll}</span>
    </div>
  );
}

export function ServicePanel({ copy, t, index, color, goTo }) {
  const expertise = EXPERTISES[index];
  const item = t.services.items[expertise.key];
  const remember = () => {
    try {
      window.sessionStorage.setItem(IDEA_STORAGE_KEY, JSON.stringify({ services: [SERVICE_FOR_EXPERTISE[expertise.key]] }));
    } catch {
      // storage is optional: the form then simply starts empty
    }
  };
  return (
    <div className="v2-side v2-side-left" style={{ '--v2-accent': color }}>
      <p className="v2-kicker">
        {copy.whatWeDo} <b>{String(index + 1).padStart(2, '0')}</b> / {String(EXPERTISES.length).padStart(2, '0')}
      </p>
      <h2>{item.title}</h2>
      <p className="v2-lead">{item.desc}</p>
      <ul className="v2-bullets">
        {item.bullets.map((bullet) => (
          <li key={bullet}>
            <Check size={12} aria-hidden="true" />
            {bullet}
          </li>
        ))}
      </ul>
      <div className="v2-actions">
        <Link to="/#contact" onClick={remember} className="v2-button">
          {copy.discuss} <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <Link to="/work" className="v2-link">
          {copy.seeWork}
        </Link>
      </div>
      <div className="v2-dots">
        {EXPERTISES.map((e, i) => (
          <button
            key={e.key}
            type="button"
            className={i === index ? 'is-on' : ''}
            onClick={() => goTo(`service-${i}`)}
            aria-label={t.services.items[e.key].title}
            aria-current={i === index ? 'step' : undefined}
          />
        ))}
      </div>
    </div>
  );
}

export function WorkPanel({ copy, lang, projects, index, goTo }) {
  const project = projects[index];
  const stat = V2_STATS[project.key] || project.stats?.[project.stats.length - 1] || null;
  const big = stat ? String(pick(stat.value, lang)) : String(pick(project.period, lang));
  return (
    <div className="v2-side v2-side-right" style={{ '--v2-accent': project.color }}>
      <p className="v2-title">
        {copy.workTitle[0]}
        <br />
        {copy.workTitle[1]}
      </p>
      <div className="v2-tabs">
        {projects.map((p, i) => (
          <button key={p.key} type="button" className={i === index ? 'is-on' : ''} onClick={() => goTo(`work-${i}`)}>
            {pick(p.title, lang)}
          </button>
        ))}
      </div>
      <div className="v2-case">
        <p className="v2-kicker">{pick(project.tag, lang)}</p>
        <h2>{pick(project.title, lang)}</h2>
        <p className="v2-stat">
          <Rolling key={`${project.key}-${lang}`} value={big} />
          {stat && <small>{pick(stat.label, lang)}</small>}
        </p>
        <p className="v2-lead v2-clamp">{pick(project.summary, lang)}</p>
        <div className="v2-actions">
          <Link to="/work" className="v2-button">
            {copy.openProject} <ArrowRight size={15} aria-hidden="true" />
          </Link>
          {project.url && (
            <a className="v2-link" href={project.url} target="_blank" rel="noreferrer">
              {copy.visit} <ExternalLink size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProcessPanel({ copy, t, index, goTo }) {
  const keys = Object.keys(t.process.steps);
  const step = t.process.steps[keys[index]];
  return (
    <div className="v2-process">
      <p className="v2-title">
        {copy.processTitle[0]}
        <br />
        {copy.processTitle[1]}
      </p>
      <div className="v2-process-step" key={keys[index]}>
        <p className="v2-kicker">
          {copy.step} {index + 1}
        </p>
        <h2>{step.title}</h2>
        <p className="v2-lead">{step.desc}</p>
      </div>
      <ol className="v2-numbers">
        {keys.map((k, i) => (
          <li key={k} className={i === index ? 'is-on' : i < index ? 'is-done' : ''}>
            <button type="button" onClick={() => goTo(`process-${i}`)} aria-label={t.process.steps[k].title}>
              <svg viewBox="0 0 90 150" aria-hidden="true">
                <text x="45" y="128" textAnchor="middle">
                  {i + 1}
                </text>
              </svg>
              <span>{t.process.steps[k].title}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function StartPanel({ copy, t }) {
  return (
    <div className="v2-start">
      <p className="v2-title v2-title-big">{copy.startTitle}</p>
      <div className="v2-cards">
        {copy.starts.map((card, i) => (
          <Link key={card.key} to={card.href} className={`v2-card${i === 1 ? ' is-main' : ''}`}>
            <b>{String(i + 1).padStart(2, '0')}</b>
            <strong>{card.title}</strong>
            <span>{card.desc}</span>
            <em>
              {card.cta} <ArrowRight size={14} aria-hidden="true" />
            </em>
          </Link>
        ))}
      </div>
      <footer className="v2-foot">
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        <Link to="/privacybeleid">{t.footer.privacy}</Link>
        <Link to="/algemene-voorwaarden">{t.footer.terms}</Link>
        <Link to="/#top">{copy.current}</Link>
      </footer>
    </div>
  );
}
