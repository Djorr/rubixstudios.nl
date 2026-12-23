import Seo from '@/components/Seo';
import RubixNav from '@/components/RubixNav';
import AmbientStage3D from '@/components/three/AmbientStage3D';
import RubixIntroCurtain from '@/components/RubixIntroCurtain';
import Hero from '@/components/Hero';
import RubixStoryWalkthrough from '@/components/RubixStoryWalkthrough';
import Partners from '@/components/Partners';
import RubixScrollStage from '@/components/RubixScrollStage';
import RubixCubeLogic from '@/components/RubixCubeLogic';
import RubixReel from '@/components/RubixReel';
import Showcase from '@/components/Showcase';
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
      <RubixIntroCurtain />
      <AmbientStage3D />
      <RubixNav />
      <main id="main" className="relative z-10">
        <Hero />
        <RubixStoryWalkthrough />
        <Partners />
        <RubixScrollStage />
        <RubixCubeLogic />
        <RubixReel />
        <Showcase />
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
