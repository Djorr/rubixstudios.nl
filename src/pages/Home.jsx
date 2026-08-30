import Seo from '@/components/Seo';
import RubixNav from '@/components/RubixNav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Services from '@/components/Services';
import Story from '@/components/Story';
import Portfolio from '@/components/Portfolio';
import Team from '@/components/Team';
import HelpSection from '@/components/HelpSection';
import Process from '@/components/Process';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#FAFBFF] text-[#0A0A14] overflow-x-hidden">
      <Seo titleKey="home" path="/" />
      <RubixNav />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Story />
        <Portfolio />
        <Team />
        <HelpSection />
        <Process />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}