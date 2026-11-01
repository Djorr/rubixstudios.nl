import Seo from '@/components/Seo';
import RubixNav from '@/components/RubixNav';
import Showcase from '@/components/Showcase';
import Footer from '@/components/Footer';

export default function Work() {
  return (
    <div className="relative min-h-screen bg-ink text-white overflow-x-hidden">
      <Seo titleKey="work" path="/work" />
      <RubixNav />
      <main id="main">
        <Showcase full />
      </main>
      <Footer />
    </div>
  );
}
