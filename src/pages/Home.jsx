import Seo from '@/components/Seo';
import RubixNav from '@/components/RubixNav';
import AmbientStage3D from '@/components/three/AmbientStage3D';
import CursorAura from '@/components/CursorAura';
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

export default function Home() {
  return (
    <div className="relative min-h-screen bg-ink text-white overflow-x-clip">
      <Seo titleKey="home" path="/" />
      <AmbientStage3D />
      <CursorAura />
      <RubixNav />
      <main id="main" className="relative z-10">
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
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
