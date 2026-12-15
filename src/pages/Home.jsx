import Seo from '@/components/Seo';
import RubixNav from '@/components/RubixNav';
import ArchitecturalChrome from '@/components/ArchitecturalChrome';
import Hero from '@/components/Hero';
import Partners from '@/components/Partners';
import RubixManifesto from '@/components/RubixManifesto';
import RubixJourney from '@/components/RubixJourney';
import Showcase from '@/components/Showcase';
import RubixArchitecture from '@/components/RubixArchitecture';
import Services from '@/components/Services';
import PainPoints from '@/components/PainPoints';
import Process from '@/components/Process';
import Founder from '@/components/Founder';
import Testimonials from '@/components/Testimonials';
import Marquee from '@/components/Marquee';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-ink text-white overflow-x-clip">
      <Seo titleKey="home" path="/" />
      <ArchitecturalChrome />
      <RubixNav />
      <main id="main" className="relative z-10">
        <Hero />
        <Partners />
        <RubixManifesto />
        <RubixJourney />
        <Showcase />
        <RubixArchitecture />
        <Services />
        <PainPoints />
        <Process />
        <Founder />
        <Testimonials />
        <Marquee />
        <ContactSection />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
