import Seo from '@/components/Seo';
import RubixNav from '@/components/RubixNav';
import AmbientStage3D from '@/components/three/AmbientStage3D';
import ArchitecturalChrome from '@/components/ArchitecturalChrome';
import Showcase from '@/components/Showcase';
import Footer from '@/components/Footer';

export default function Work() {
  return (
    <div className="relative min-h-screen bg-ink text-white overflow-x-clip">
      <Seo titleKey="work" path="/work" />
      <AmbientStage3D />
      <ArchitecturalChrome />
      <RubixNav />
      <main id="main" className="relative z-10">
        <Showcase full />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
