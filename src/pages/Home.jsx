import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Seo from '@/components/Seo';
import RubixNav from '@/components/RubixNav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Partners from '@/components/Partners';
import PainPoints from '@/components/PainPoints';
import Services from '@/components/Services';
import Showcase from '@/components/Showcase';
import Founder from '@/components/Founder';
import Testimonials from '@/components/Testimonials';
import Process from '@/components/Process';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import Intro from '@/components/v2/Intro';
import { EXPERTISES } from '@/lib/cube';
import { EXPERTISE_EVENT, markIntroSeen, shouldShowIntro } from '@/lib/intro';

export default function Home() {
  const navigate = useNavigate();
  const [intro, setIntro] = useState(shouldShowIntro);
  const [revealed, setRevealed] = useState(() => !shouldShowIntro());
  const pageRef = useRef(null);

  // Behind the intro the page is there (for search engines) but hidden, still and out of reach.
  useEffect(() => {
    const page = pageRef.current;
    if (revealed || !page) return undefined;
    page.setAttribute('inert', '');
    document.documentElement.style.overflow = 'hidden';
    return () => {
      page.removeAttribute('inert');
      document.documentElement.style.overflow = '';
    };
  }, [revealed]);

  const reveal = useCallback(
    (key) => {
      markIntroSeen();
      setRevealed(true);
      if (!key) return;
      if (!EXPERTISES.some((e) => e.key === key)) {
        navigate('/work'); // the Discord and game tiles
        return;
      }
      // Wait one frame so the page can scroll again.
      window.requestAnimationFrame(() => {
        window.dispatchEvent(new CustomEvent(EXPERTISE_EVENT, { detail: key }));
        const phone = window.matchMedia('(max-width: 639px)').matches;
        const target = (phone && document.querySelector(`[data-expertise="${key}"]`)) || document.getElementById('diensten');
        target?.scrollIntoView({ behavior: 'instant', block: 'start' });
        if (phone) window.scrollBy({ top: -90, behavior: 'instant' }); // keep clear of the menu bar
      });
    },
    [navigate]
  );
  const done = useCallback(() => setIntro(false), []);

  return (
    <>
      {intro && <Intro onReveal={reveal} onDone={done} />}
      <div ref={pageRef} className="relative min-h-screen bg-ink text-white overflow-x-clip" style={revealed ? undefined : { visibility: 'hidden' }}>
        <Seo titleKey="home" path="/" />
        <RubixNav />
        <main id="main">
          <Hero />
          <PainPoints />
          <Marquee />
          <Partners />
          <Showcase />
          <Services />
          <Testimonials />
          <Founder />
          <Process />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
