import RubixNav from '@/components/RubixNav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Services from '@/components/Services';
import StudioStory from '@/components/StudioStory';
import Process from '@/components/Process';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#05050A] text-white overflow-x-hidden">
      <RubixNav />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <StudioStory />
        <Process />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}