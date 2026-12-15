import { useEffect, useState } from 'react';
import AOS from 'aos';
import { useReducedMotion } from './hooks/useReducedMotion';

import Header from './components/Header';
import Hero from './sections/Hero';
import DisciplineOverview from './sections/DisciplineOverview';
import About from './sections/About';
import EngineeringServices from './sections/EngineeringServices';
import StructuralLaboratory from './sections/StructuralLaboratory';
import EngineeringDeliverables from './sections/EngineeringDeliverables';
import CaseStudies from './sections/CaseStudies';
import Statistics from './sections/Statistics';
import GeotechnicalEngineering from './sections/GeotechnicalEngineering';
import InfrastructureEngineering from './sections/InfrastructureEngineering';
import EngineeringQuality from './sections/EngineeringQuality';
import DigitalEngineering from './sections/DigitalEngineering';
import EngineeringWorkflow from './sections/EngineeringWorkflow';
import EngineeringTeam from './sections/EngineeringTeam';
import WhyChooseUs from './sections/WhyChooseUs';
import TechnicalGallery from './sections/TechnicalGallery';
import Consultation from './sections/Consultation';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import FinalCTA from './sections/FinalCTA';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const reducedMotion = useReducedMotion();
  const [preselectedService, setPreselectedService] = useState('');

  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: 'ease-out-cubic',
      offset: 64,
      once: true,
      mirror: false,
      disable: reducedMotion,
    });
  }, [reducedMotion]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#202C39]">
      <a href="#main-content" className="skip-link">
        Skip to Main Content
      </a>

      <Header />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero />
        <DisciplineOverview />
        <About />
        <EngineeringServices
          onSelectServiceForConsultation={setPreselectedService}
        />
        <StructuralLaboratory />
        <EngineeringDeliverables />
        <CaseStudies />
        <Statistics />
        <GeotechnicalEngineering />
        <InfrastructureEngineering />
        <EngineeringQuality />
        <DigitalEngineering />
        <EngineeringWorkflow />
        <EngineeringTeam />
        <WhyChooseUs />
        <TechnicalGallery />
        <Consultation preselectedService={preselectedService} />
        <Testimonials />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
