import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsGallery } from './components/ProjectsGallery';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { EnquirySection } from './components/EnquirySection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export function App() {
  const [selectedService, setSelectedService] = useState<string>('Main Wood Work');

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireWithService = (serviceValue: string) => {
    setSelectedService(serviceValue);
    scrollToSection('#enquiry');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF6EE] text-[#242424]">
        <Header onGetQuote={() => scrollToSection('#enquiry')} />

        <main>
          <Hero
            onExploreWork={() => scrollToSection('#projects')}
            onGetQuote={() => scrollToSection('#enquiry')}
          />

          <ServicesSection onEnquireService={handleEnquireWithService} />

          <AboutSection onConsultation={() => scrollToSection('#enquiry')} />

          <ProjectsGallery onEnquireConcept={handleEnquireWithService} />

          <ProcessSection />

          <WhyChooseUs />

          <EnquirySection preselectedService={selectedService} />

          <FinalCta
            onDiscussProject={() => scrollToSection('#enquiry')}
            onGetQuote={() => scrollToSection('#enquiry')}
          />
        </main>

        <Footer onSelectService={handleEnquireWithService} />

        <WhatsAppFloat />
      </div>
    </MotionConfig>
  );
}

export default App;
