import Seo from '@/components/Seo';
import RubixNav from '@/components/RubixNav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Partners from '@/components/Partners';
import PainPoints from '@/components/PainPoints';
import Deliverables from '@/components/Deliverables';
import Services from '@/components/Services';
import Showcase from '@/components/Showcase';
import Founder from '@/components/Founder';
import Testimonials from '@/components/Testimonials';
import Process from '@/components/Process';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-ink text-white overflow-x-hidden">
      <Seo titleKey="home" path="/" />
      <RubixNav />
      <main>
        <Hero />
        <PainPoints />
        <Deliverables />
        <Marquee />
        <Partners />
        <Services />
        <Showcase />
        <Testimonials />
        <Founder />
        <Process />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
