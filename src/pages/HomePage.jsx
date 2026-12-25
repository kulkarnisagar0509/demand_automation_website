import SiteLayout from '../components/SiteLayout.jsx';
import HeroSection from '../components/HeroSection.jsx';
import TrustStrip from '../components/TrustStrip.jsx';
import AboutSection from '../components/AboutSection.jsx';
import ServicesSection from '../components/ServicesSection.jsx';
import ProblemsSection from '../components/ProblemsSection.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import ProcessSection from '../components/ProcessSection.jsx';
import ApplicationsSection from '../components/ApplicationsSection.jsx';
import RecentWork from '../components/RecentWork.jsx';
import TrustAndBrands from '../components/TrustAndBrands.jsx';
import FAQSection from '../components/FAQSection.jsx';
import FinalCTA from '../components/FinalCTA.jsx';

export default function HomePage() {
  return (
    <SiteLayout isHome>
      <HeroSection />
      <TrustStrip />
      <AboutSection />
      <ServicesSection />
      <ProblemsSection />
      <WhyChooseUs />
      <ProcessSection />
      <ApplicationsSection />
      <RecentWork />
      <TrustAndBrands />
      <FAQSection />
      <FinalCTA />
    </SiteLayout>
  );
}
