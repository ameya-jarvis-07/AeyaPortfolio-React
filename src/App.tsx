import Navbar from './components/Navbar';
import PageLoader from './components/PageLoader';
import HeroSection from './components/HeroSection';
import IntroSection from './components/IntroSection';
import HowItWorksSection from './components/HowItWorksSection';
import FeaturesSection from './components/FeaturesSection';
import ContactSection from './components/CTASection';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <div className="grain-overlay" />
      <PageLoader />
      <Navbar />
      <HeroSection />
      <IntroSection />
      <HowItWorksSection />
      <FeaturesSection />
      <ContactSection />
      <Footer />
    </>
  );
}
