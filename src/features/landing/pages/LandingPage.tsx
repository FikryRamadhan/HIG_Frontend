import React from 'react';
import LandingHeader from '../components/LandingHeader';
import AboutSection from '../components/AboutSection';
import SubsidiariesSection from '../components/SubsidiariesSection';
import ProductsSection from '../components/ProductsSection';
import LocationsSection from '../components/LocationsSection';
import LandingFooter from '../components/LandingFooter';
import WhatsAppButton from '../../../components/ui/WhatsAppButton';
import ChatbotButton from '../../../components/ui/ChatbotButton'; // Import ChatbotButton

const LandingPage: React.FC = () => {
  return (
    <div className="font-poppins">
      <LandingHeader />
      <AboutSection />
      <SubsidiariesSection />
      <ProductsSection />
      <LocationsSection />
      <LandingFooter />
      <ChatbotButton /> {/* Render ChatbotButton here */}
      <WhatsAppButton />
    </div>
  );
};

export default LandingPage;
