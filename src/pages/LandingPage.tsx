import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ContentChannels from '../components/ContentChannels';
import DeviceSupport from '../components/DeviceSupport';
import Pricing from '../components/Pricing';
import Footer from '../components/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background-dark text-white font-sans selection:bg-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <ContentChannels />
        <DeviceSupport />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
