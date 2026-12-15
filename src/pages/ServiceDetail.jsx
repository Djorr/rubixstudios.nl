import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock, Sparkles } from 'lucide-react';
import Seo from '@/components/Seo';
import RubixNav from '@/components/RubixNav';
import AmbientStage3D from '@/components/three/AmbientStage3D';
import Cube3D from '@/components/three/Cube3D';
import Footer from '@/components/Footer';
import { Image } from '@/components/ui/image';
import { useI18n } from '@/lib/i18n';
import { IDEA_EVENT, IDEA_STORAGE_KEY, SERVICE_PAGES } from '@/lib/site';
import { PROJECTS, pick } from '@/lib/work';

/**
 * Dedicated expertise page (/diensten/:slug):
 * Turns the 3D Rubik's cube to that exact face, explains the cube logic,
 * shows deliverables, out-of-the-box possibilities, weeks-vs-months speed,
 * and links directly to matching real cases + pre-filled contact.
 */
export default function ServiceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { lang, t } = useI18n();
  const ui = t.servicePageUi;

  const meta = SERVICE_PAGES.find((s) => s.slug === slug);
  if (!meta) return <Navigate to="/#diensten" replace />;

  const copy = t.servicePages[meta.slug];
  const baseService = t.services.items[meta.expertiseKey];
  const related = meta.projectKeys
    .map((key) => PROJECTS.find((p) => p.key === key))
    .filter((p) => p && p.images && p.images.length > 0);
  const others = SERVICE_PAGES.filter((s) => s.slug !== meta.slug);

  const openContactWithService = () => {
    const detail = { services: [meta.contactKey] };
    try {
      window.sessionStorage.setItem(IDEA_STORAGE_KEY, JSON.stringify(detail));
    } catch {
      // storage optional
    }
    window.dispatchEvent(new CustomEvent(IDEA_EVENT, { detail }));
    navigate('/#contact');
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  return (
    <div className="relative min-h-screen bg-ink text-white overflow-x-clip">
      <Seo
        title={`${baseService.title} | Rubix Studios`}
        description={copy.sub}
        path={`/diensten/${meta.slug}`}
      />
      <AmbientStage3D />
      <RubixNav />

      <main id="main" className="relative z-10">
        {/* Hero */}
        <section className="relative pt-28 sm:pt-36 pb-12 sm:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs text-white/50">
              <Link to="/" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                <ArrowLeft size={14} aria-hidden="true" /> {ui.backHome}
              </Link>
              <span aria-hidden="true">/</span>
              <a href="/#diensten" className="hover:text-white transition-colors">
                {ui.allServices}
              </a>
              <span aria-hidden="true">/</span>
              <span style={{ color: meta.color }}>{baseService.title}</span>
            </div>

            <div className="mt-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-center">
              <div>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em]" style={{ color: meta.color }}>
                  {copy.eyebrow}
                </span>
                <h1 className="mt-3 font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-white leading-[1.06] tracking-tight">
                  {copy.headline}
                </h1>
                <p className="mt-5 text-base sm:text-lg text-white/65 leading-relaxed max-w-2xl">
                  {copy.sub}
                </p>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={openContactWithService}
                    className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono-tech text-xs font-bold text-white transition-transform hover:scale-[1.02]"
                    style={{ backgroundColor: meta.color, color: meta.color === '#FFD600' ? '#07070D' : '#FFFFFF' }}
                  >
                    {ui.discussCta} <ArrowRight size={15} aria-hidden="true" />
                  </button>
                  <Link
                    to="/over-ons"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 font-mono-tech text-xs font-bold text-white/85 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {t.cubeLogic.readStoryCta}
                  </Link>
                </div>
              </div>

              {/* Desktop 3D Cube turned to this exact face */}
              <div className="hidden lg:flex relative mx-auto h-[320px] w-[320px] items-center justify-center">
                <div
                  className="absolute inset-10 rounded-full blur-3xl opacity-30"
                  style={{ backgroundColor: meta.color }}
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-4 rounded-full border border-dashed"
                  style={{ borderColor: `${meta.color}44` }}
                  aria-hidden="true"
                />
                <Cube3D mode="faces" face={meta.face} className="relative z-10 h-full w-full" />
              </div>
            </div>

            {/* Rubik's Cube Logic Callout */}
            <div
              className="mt-10 rounded-3xl card-dark metal-rim p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
              style={{ borderLeftWidth: '3px', borderLeftColor: meta.color }}
            >
              <span
                className="self-start sm:self-center inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] font-bold"
                style={{ backgroundColor: `${meta.color}20`, color: meta.color }}
              >
                <Sparkles size={12} aria-hidden="true" /> {ui.cubeFactLabel}
              </span>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed">{copy.cubeFact}</p>
            </div>
          </div>
        </section>

        {/* Deliverables + Out-of-the-box + Speed */}
        <section className="relative py-12 sm:py-20 border-t border-white/[0.06]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-3xl card-dark metal-rim p-6 sm:p-8">
              <h2 className="font-display font-bold text-2xl text-white">{ui.whatWeBuild}</h2>
              <ul className="mt-5 space-y-3.5">
                {copy.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-white/75 leading-relaxed">
                    <Check size={16} className="mt-1 shrink-0" style={{ color: meta.color }} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-5">
              <div className="rounded-3xl card-dark metal-rim p-6 sm:p-8 flex-1">
                <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em]" style={{ color: meta.color }}>
                  <Sparkles size={13} aria-hidden="true" /> {ui.outOfBoxTitle}
                </div>
                <ul className="mt-4 space-y-3">
                  {copy.outOfBox.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-white/80 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: meta.color }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl card-dark metal-rim p-6 sm:p-7">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#00C2A8]">
                  <Clock size={14} aria-hidden="true" /> {ui.speedTitle}
                </div>
                <p className="mt-2 text-sm text-white/60">{ui.speedSub}</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-[#00C2A8]/35 bg-[#00C2A8]/[0.06] p-3.5">
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#00C2A8]">{ui.typicalTime}</div>
                    <div className="mt-1 font-display font-bold text-lg sm:text-xl text-white">{copy.rubixTime}</div>
                  </div>
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3.5">
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-white/45">{ui.traditionalTime}</div>
                    <div className="mt-1 font-display font-bold text-lg sm:text-xl text-white/50 line-through">{copy.agencyTime}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related real cases */}
        <section className="relative py-12 sm:py-20 border-t border-white/[0.06]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-white mb-8">{ui.relatedTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((project) => (
                <Link
                  key={project.key}
                  to={`/werk/${project.key}`}
                  className="group card-dark metal-rim rounded-3xl overflow-hidden flex flex-col hover:border-white/25 hover:-translate-y-0.5 transition-all"
                >
                  <div className="relative aspect-[16/10] bg-black overflow-hidden">
                    <Image
                      src={project.images[0].src}
                      alt={pick(project.title, lang)}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <span className="font-mono-tech text-[10px] uppercase tracking-widest font-bold" style={{ color: project.color }}>
                      {pick(project.tag, lang)}
                    </span>
                    <h3 className="mt-1.5 font-display font-bold text-xl text-white">{pick(project.title, lang)}</h3>
                    <p className="mt-2 text-sm text-white/60 line-clamp-2 flex-1">{pick(project.summary, lang)}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-white/85 group-hover:text-white">
                      {ui.viewCase} <ArrowUpRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Other cube faces switcher */}
        <section className="relative py-12 sm:py-20 border-t border-white/[0.06]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white mb-6">{ui.otherServices}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  to={`/diensten/${other.slug}`}
                  className="group rounded-2xl card-dark p-4 hover:border-white/25 transition-all flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: other.color }} />
                    <span className="font-display font-semibold text-sm text-white truncate">
                      {t.services.items[other.expertiseKey].title}
                    </span>
                  </div>
                  <ArrowRight size={14} className="text-white/40 group-hover:text-white shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
