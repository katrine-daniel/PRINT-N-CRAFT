import React, { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientsSection from './components/ClientsSection';
import ServicesGrid from './components/ServicesGrid';
import PortfolioGallery from './components/PortfolioGallery';
import WhyChooseUs from './components/WhyChooseUs';
import FeaturedProducts from './components/FeaturedProducts';
import AboutSection from './components/AboutSection';
import EstimateCalculator from './components/EstimateCalculator';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ServiceModal from './components/ServiceModal';
import { WhatsAppIcon } from './components/ui';
import { whatsappHref } from './data/contactData';

export default function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [estimateServiceId, setEstimateServiceId] = useState(null);

  const handleOpenEstimate = (serviceId) => {
    if (serviceId) {
      setEstimateServiceId(serviceId);
    }
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
  };

  const closeModal = useCallback(() => setSelectedService(null), []);

  return (
    <div className="min-h-screen overflow-x-clip">
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <Navbar onOpenEstimate={() => handleOpenEstimate()} />

      <main>
        <Hero onOpenEstimate={() => handleOpenEstimate()} />
        <ClientsSection />
        <ServicesGrid onSelectService={setSelectedService} />
        <PortfolioGallery />
        <WhyChooseUs />
        <FeaturedProducts onSelectService={setSelectedService} />
        <AboutSection />
        <EstimateCalculator preselectedServiceId={estimateServiceId} />
        <ContactSection />
      </main>

      <Footer />

      {/* Always-available WhatsApp shortcut */}
      <a
        href={whatsappHref('Hi Print N Craft, I want to inquire about printing/signage services.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Print N Craft on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition hover:-translate-y-0.5 hover:scale-105 sm:bottom-7 sm:right-7"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>

      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={closeModal}
          onOpenEstimate={(id) => handleOpenEstimate(id)}
        />
      )}
    </div>
  );
}
