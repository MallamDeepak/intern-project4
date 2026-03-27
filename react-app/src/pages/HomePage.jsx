import React, { useState } from 'react';
import HeroSection from '../components/home/HeroSection';
import IeltsPromoModal from '../components/home/IeltsPromoModal';
import EligibilityModal from '../components/home/EligibilityModal';
import ServicesGrid from '../components/home/ServicesGrid';
import GuidanceSteps from '../components/home/GuidanceSteps';
import StatsSection from '../components/home/StatsSection';
import TestimonialsCarousel from '../components/home/TestimonialsCarousel';

const HomePage = () => {
  const [isIeltsModalOpen, setIsIeltsModalOpen] = useState(false);
  const [isEligModalOpen, setIsEligModalOpen] = useState(false);

  return (
    <div className="flex flex-col">
      <HeroSection 
        onOpenIelts={() => setIsIeltsModalOpen(true)} 
        onOpenElig={() => setIsEligModalOpen(true)} 
      />
      <ServicesGrid onOpenElig={() => setIsEligModalOpen(true)} />
      <GuidanceSteps />
      <StatsSection />
      <TestimonialsCarousel />

      {/* Modals */}
      {isIeltsModalOpen && <IeltsPromoModal onClose={() => setIsIeltsModalOpen(false)} />}
      {isEligModalOpen && <EligibilityModal onClose={() => setIsEligModalOpen(false)} />}
    </div>
  );
};

export default HomePage;
