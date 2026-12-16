import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  ChevronDown,
  Clapperboard,
  Globe,
  Layers,
  Megaphone,
  Menu,
  Palette,
  X,
  Zap,
} from 'lucide-react';
import { Image } from '@/components/ui/image';
import LanguageToggle from '@/components/LanguageToggle';
import { useT } from '@/lib/i18n';
import { LOGO_URL, SERVICE_PAGES } from '@/lib/site';
import { cn } from '@/lib/utils';

const SERVICE_ICONS = {
  branding: Palette,
  web: Globe,
  software: Zap,
  marketing: Megaphone,
  content: Clapperboard,
  ai: Bot,
};

/**
 * Primary studio navbar with accessible hover/click dropdowns on desktop
 * (About us, 6-face Expertises mega-menu, Work & featured cases) and
 * clean collapsible accordions inside the mobile menu drawer.
 */
export default function RubixNav() {
  const t = useT();
  const nm = t.navMenu;
  const reduced = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'about' | 'services' | 'work' | null
  const [mobileAccordion, setMobileAccordion] = useState(null); // 'about' | 'services' | 'work' | null

  const navWrapRef = useRef(null);
  const closeTimerRef = useRef(null);
  const hoverOpenedRef = useRef({ key: null, at: 0 });

  const closeAll = useCallback(() => {
    window.clearTimeout(closeTimerRef.current);
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileAccordion(null);
  }, []);

  // Scroll appearance
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus whenever route changes
  useEffect(() => {
    closeAll();
  }, [location.pathname, location.hash, closeAll]);

  // Escape & outside-click close + desktop resize cleanup
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') closeAll();
    };
    const onPointerDown = (e) => {
      if (navWrapRef.current && !navWrapRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const mq = window.matchMedia('(min-width: 1280px)');
    const onBp = (e) => {
      if (e.matches) {
        setMobileOpen(false);
        setMobileAccordion(null);
      } else {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    mq.addEventListener('change', onBp);
    return () => {
      window.clearTimeout(closeTimerRef.current);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
      mq.removeEventListener('change', onBp);
    };
  }, [closeAll]);

  // Smooth navigation handler that supports both route paths and /#hash anchors from any subpage
  const goTo = (href) => (e) => {
    closeAll();
    if (href.startsWith('/#')) {
      e.preventDefault();
      const id = href.slice(2);
      if (location.pathname === '/') {
        document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      } else {
        navigate('/');
        window.setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        }, 120);
      }
    }
  };

  const enterDropdown = (key) => {
    window.clearTimeout(closeTimerRef.current);
    setOpenDropdown((cur) => {
      if (cur !== key) {
        hoverOpenedRef.current = { key, at: performance.now() };
      }
      return key;
    });
  };

  const leaveDropdown = () => {
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpenDropdown(null), 140);
  };

  const toggleDropdown = (key) => {
    window.clearTimeout(closeTimerRef.current);
    setOpenDropdown((cur) => {
      if (cur === key) {
        // Ignore a click that arrives right after mouseenter opened the menu.
        if (hoverOpenedRef.current.key === key && performance.now() - hoverOpenedRef.current.at < 350) {
          hoverOpenedRef.current = { key: null, at: 0 };
          return key;
        }
        return null;
      }
      return key;
    });
  };

  const toggleMobileAccordion = (key) => {
    setMobileAccordion((cur) => (cur === key ? null : key));
  };

  const dropdownMotion = {
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: reduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 },
    transition: { duration: reduced ? 0 : 0.16, ease: 'easeOut' },
  };

  return (
    <header
      ref={navWrapRef}
      className={cn('fixed top-0 inset-x-0 z-50 transition-all duration-300', scrolled ? 'py-2.5 sm:py-3' : 'py-3 sm:py-5')}
    >
      {!reduced && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#FF0055] via-[#FFD600] to-[#00C2A8]"
          style={{ scaleX: progress }}
        />
      )}

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#FF0055] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-sm focus:font-bold focus:text-white"
      >
        {t.nav.skip}
      </a>

      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <div
          className={cn(
            'relative flex items-center justify-between gap-2 rounded-2xl px-2.5 sm:px-4 py-2 sm:py-2.5 transition-all duration-300',
            scrolled || mobileOpen || openDropdown
              ? 'glass-dark shadow-lg shadow-black/45'
              : 'bg-[#07070D]/75 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none border border-white/[0.06] sm:border-transparent'
          )}
        >
          {/* Brand mark */}
          <Link to="/" onClick={closeAll} className="flex items-center gap-2 sm:gap-3 min-w-0 rounded-xl" aria-label="Rubix Studios">
            <div className="relative h-8 w-8 sm:h-10 sm:w-10 shrink-0 rounded-lg sm:rounded-xl overflow-hidden ring-1 ring-white/15">
              <Image src={LOGO_URL} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="leading-none min-w-0">
              <span className="block font-display font-extrabold text-[15px] sm:text-lg tracking-tight text-white truncate">
                Rubix<span className="text-[#FF0055]"> Studios</span>
              </span>
              <span className="hidden sm:block whitespace-nowrap font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/40">
                {t.brand.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with Rich Dropdowns */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Primary">
            {/* 1. About us dropdown */}
            <div
              className="relative"
              onMouseEnter={() => enterDropdown('about')}
              onMouseLeave={leaveDropdown}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'about'}
                aria-controls="nav-dd-about"
                onClick={() => toggleDropdown('about')}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-mono-tech text-sm transition-colors',
                  openDropdown === 'about' || location.pathname === '/over-ons'
                    ? 'text-white bg-white/[0.06]'
                    : 'text-white/65 hover:text-white hover:bg-white/5'
                )}
              >
                <span>{nm.aboutLabel}</span>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className={cn('transition-transform duration-200', openDropdown === 'about' && 'rotate-180')}
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'about' && (
                  <motion.div
                    id="nav-dd-about"
                    {...dropdownMotion}
                    className="absolute left-0 top-full pt-3 w-[340px]"
                  >
                    <div className="rounded-2xl bg-[#090A12] p-2.5 metal-rim shadow-2xl shadow-black/75 backdrop-blur-xl">
                      <ul className="space-y-1">
                        {nm.aboutItems.map((item) => {
                          const content = (
                            <>
                              <span
                                className="mt-1.5 h-2 w-2 rounded-full shrink-0"
                                style={{ backgroundColor: item.color }}
                                aria-hidden="true"
                              />
                              <span className="min-w-0">
                                <span className="block font-display text-sm font-semibold text-white group-hover:text-white">
                                  {item.label}
                                </span>
                                <span className="block text-xs text-white/50 leading-snug mt-0.5">
                                  {item.desc}
                                </span>
                              </span>
                            </>
                          );
                          return (
                            <li key={item.href}>
                              {item.href.startsWith('/#') ? (
                                <a
                                  href={item.href}
                                  onClick={goTo(item.href)}
                                  className="group flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-white/[0.06] transition-colors"
                                >
                                  {content}
                                </a>
                              ) : (
                                <Link
                                  to={item.href}
                                  onClick={closeAll}
                                  className="group flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-white/[0.06] transition-colors"
                                >
                                  {content}
                                </Link>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 2. Expertises 6-face mega dropdown */}
            <div
              className="relative"
              onMouseEnter={() => enterDropdown('services')}
              onMouseLeave={leaveDropdown}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'services'}
                aria-controls="nav-dd-services"
                onClick={() => toggleDropdown('services')}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-mono-tech text-sm transition-colors',
                  openDropdown === 'services' || location.pathname.startsWith('/diensten')
                    ? 'text-white bg-white/[0.06]'
                    : 'text-white/65 hover:text-white hover:bg-white/5'
                )}
              >
                <span>{nm.servicesLabel}</span>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className={cn('transition-transform duration-200', openDropdown === 'services' && 'rotate-180')}
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'services' && (
                  <motion.div
                    id="nav-dd-services"
                    {...dropdownMotion}
                    className="absolute right-0 top-full pt-3 w-[560px]"
                  >
                    <div className="rounded-2xl bg-[#090A12] p-3 metal-rim shadow-2xl shadow-black/75 backdrop-blur-xl">
                      <ul className="grid grid-cols-2 gap-1.5">
                        {SERVICE_PAGES.map((svc) => {
                          const Icon = SERVICE_ICONS[svc.expertiseKey] || Layers;
                          const title = t.services.items[svc.expertiseKey].title;
                          const desc = nm.serviceDescs[svc.slug];
                          return (
                            <li key={svc.slug}>
                              <Link
                                to={`/diensten/${svc.slug}`}
                                onClick={closeAll}
                                className="group flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-white/[0.06] transition-colors"
                              >
                                <span
                                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105"
                                  style={{ backgroundColor: `${svc.color}1c`, color: svc.color }}
                                >
                                  <Icon size={17} aria-hidden="true" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block font-display text-sm font-semibold text-white">
                                    {title}
                                  </span>
                                  <span className="block text-xs text-white/50 leading-snug mt-0.5">
                                    {desc}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="mt-2 pt-2 border-t border-white/[0.08]">
                        <a
                          href="/#diensten"
                          onClick={goTo('/#diensten')}
                          className="group flex items-center justify-between rounded-xl px-3 py-2 font-mono-tech text-xs text-white/65 hover:text-white hover:bg-white/[0.05] transition-colors"
                        >
                          <span>{nm.servicesFooter}</span>
                          <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3. Work & featured cases dropdown */}
            <div
              className="relative"
              onMouseEnter={() => enterDropdown('work')}
              onMouseLeave={leaveDropdown}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'work'}
                aria-controls="nav-dd-work"
                onClick={() => toggleDropdown('work')}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-mono-tech text-sm transition-colors',
                  openDropdown === 'work' || location.pathname === '/work' || location.pathname.startsWith('/werk')
                    ? 'text-white bg-white/[0.06]'
                    : 'text-white/65 hover:text-white hover:bg-white/5'
                )}
              >
                <span>{nm.workLabel}</span>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className={cn('transition-transform duration-200', openDropdown === 'work' && 'rotate-180')}
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'work' && (
                  <motion.div
                    id="nav-dd-work"
                    {...dropdownMotion}
                    className="absolute right-0 top-full pt-3 w-[360px]"
                  >
                    <div className="rounded-2xl bg-[#090A12] p-3 metal-rim shadow-2xl shadow-black/75 backdrop-blur-xl">
                      <Link
                        to={nm.workAll.href}
                        onClick={closeAll}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-3 hover:border-white/20 hover:bg-white/[0.07] transition-all"
                      >
                        <div className="min-w-0">
                          <div className="font-display text-sm font-bold text-white">{nm.workAll.label}</div>
                          <div className="text-xs text-white/50 mt-0.5">{nm.workAll.desc}</div>
                        </div>
                        <ArrowRight size={15} className="text-white/60 group-hover:text-white shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>

                      <div className="mt-3 px-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/40">
                        {nm.workFeaturedTitle}
                      </div>
                      <ul className="mt-1.5 space-y-1">
                        {nm.workFeatured.map((c) => (
                          <li key={c.href}>
                            <Link
                              to={c.href}
                              onClick={closeAll}
                              className="group flex items-center justify-between gap-3 rounded-xl px-2.5 py-2 hover:bg-white/[0.06] transition-colors"
                            >
                              <div className="flex items-start gap-2.5 min-w-0">
                                <span
                                  className="mt-1.5 h-2 w-2 rounded-full shrink-0"
                                  style={{ backgroundColor: c.color }}
                                  aria-hidden="true"
                                />
                                <div className="min-w-0">
                                  <div className="font-display text-sm font-semibold text-white truncate">{c.label}</div>
                                  <div className="text-xs text-white/45 truncate">{c.desc}</div>
                                </div>
                              </div>
                              <ArrowUpRight size={13} className="text-white/35 group-hover:text-white shrink-0" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 4. Direct Contact link */}
            <a
              href="/#contact"
              onClick={goTo('/#contact')}
              className="px-3 py-2 rounded-lg font-mono-tech text-sm text-white/65 hover:text-white hover:bg-white/5 transition-colors"
            >
              {t.nav.contact}
            </a>

            <LanguageToggle className="ml-2" />

            <a
              href="/#contact"
              onClick={goTo('/#contact')}
              className="ml-2 inline-flex items-center gap-2 rounded-lg bg-[#FF0055] px-4 py-2 font-mono-tech text-sm font-bold text-white hover:bg-[#ff1f6e] transition-colors glow-pink"
            >
              {t.nav.cta} <ArrowRight size={14} aria-hidden="true" />
            </a>
          </nav>

          {/* Mobile Controls */}
          <div className="xl:hidden flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LanguageToggle />
            <button
              type="button"
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={t.nav.menu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer with Collapsible Accordions */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.nav
              id="mobile-menu"
              aria-label={t.nav.menu}
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: reduced ? 0 : 0.2, ease: 'easeOut' }}
              className="xl:hidden mt-2 glass-dark rounded-2xl p-3 flex flex-col gap-1 shadow-2xl shadow-black/60 origin-top max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain"
            >
              {/* Mobile Accordion: About us */}
              <div>
                <button
                  type="button"
                  aria-expanded={mobileAccordion === 'about'}
                  onClick={() => toggleMobileAccordion('about')}
                  className="w-full flex items-center justify-between px-3.5 py-3 rounded-xl font-mono-tech text-sm font-semibold text-white/90 hover:bg-white/5 transition-colors"
                >
                  <span>{nm.aboutLabel}</span>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className={cn('text-white/55 transition-transform duration-200', mobileAccordion === 'about' && 'rotate-180')}
                  />
                </button>
                {mobileAccordion === 'about' && (
                  <ul className="pl-2 pr-1 pb-2 space-y-1">
                    {nm.aboutItems.map((item) => (
                      <li key={item.href}>
                        {item.href.startsWith('/#') ? (
                          <a
                            href={item.href}
                            onClick={goTo(item.href)}
                            className="flex items-start gap-2.5 rounded-xl px-3 py-2 text-sm text-white/75 hover:text-white hover:bg-white/5"
                          >
                            <span className="mt-1.5 h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                            <span>
                              <span className="block font-display font-semibold text-white">{item.label}</span>
                              <span className="block text-xs text-white/50">{item.desc}</span>
                            </span>
                          </a>
                        ) : (
                          <Link
                            to={item.href}
                            onClick={closeAll}
                            className="flex items-start gap-2.5 rounded-xl px-3 py-2 text-sm text-white/75 hover:text-white hover:bg-white/5"
                          >
                            <span className="mt-1.5 h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                            <span>
                              <span className="block font-display font-semibold text-white">{item.label}</span>
                              <span className="block text-xs text-white/50">{item.desc}</span>
                            </span>
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Mobile Accordion: Expertises */}
              <div className="border-t border-white/[0.06] pt-1">
                <button
                  type="button"
                  aria-expanded={mobileAccordion === 'services'}
                  onClick={() => toggleMobileAccordion('services')}
                  className="w-full flex items-center justify-between px-3.5 py-3 rounded-xl font-mono-tech text-sm font-semibold text-white/90 hover:bg-white/5 transition-colors"
                >
                  <span>{nm.servicesLabel}</span>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className={cn('text-white/55 transition-transform duration-200', mobileAccordion === 'services' && 'rotate-180')}
                  />
                </button>
                {mobileAccordion === 'services' && (
                  <ul className="pl-2 pr-1 pb-2 space-y-1">
                    {SERVICE_PAGES.map((svc) => (
                      <li key={svc.slug}>
                        <Link
                          to={`/diensten/${svc.slug}`}
                          onClick={closeAll}
                          className="flex items-start gap-2.5 rounded-xl px-3 py-2 hover:bg-white/5"
                        >
                          <span className="mt-1.5 h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: svc.color }} />
                          <span>
                            <span className="block font-display text-sm font-semibold text-white">
                              {t.services.items[svc.expertiseKey].title}
                            </span>
                            <span className="block text-xs text-white/50">{nm.serviceDescs[svc.slug]}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Mobile Accordion: Work */}
              <div className="border-t border-white/[0.06] pt-1">
                <button
                  type="button"
                  aria-expanded={mobileAccordion === 'work'}
                  onClick={() => toggleMobileAccordion('work')}
                  className="w-full flex items-center justify-between px-3.5 py-3 rounded-xl font-mono-tech text-sm font-semibold text-white/90 hover:bg-white/5 transition-colors"
                >
                  <span>{nm.workLabel}</span>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className={cn('text-white/55 transition-transform duration-200', mobileAccordion === 'work' && 'rotate-180')}
                  />
                </button>
                {mobileAccordion === 'work' && (
                  <ul className="pl-2 pr-1 pb-2 space-y-1">
                    <li>
                      <Link
                        to={nm.workAll.href}
                        onClick={closeAll}
                        className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2.5 font-display text-sm font-bold text-white"
                      >
                        <span>{nm.workAll.label}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </li>
                    {nm.workFeatured.map((c) => (
                      <li key={c.href}>
                        <Link
                          to={c.href}
                          onClick={closeAll}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5"
                        >
                          <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                          <span className="truncate">{c.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <a
                href="/#contact"
                onClick={goTo('/#contact')}
                className="border-t border-white/[0.06] px-3.5 py-3 rounded-xl font-mono-tech text-sm text-white/85 hover:text-white hover:bg-white/5 transition-colors"
              >
                {t.nav.contact}
              </a>

              <a
                href="/#contact"
                onClick={goTo('/#contact')}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF0055] px-4 py-3 font-mono-tech text-sm font-bold text-white"
              >
                {t.nav.cta} <ArrowRight size={14} aria-hidden="true" />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
