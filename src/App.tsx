import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { DemoCustomizerDrawer } from './components/DemoCustomizerDrawer';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { ServicesSection } from './components/ServicesSection';
import { StaffSection } from './components/StaffSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { INITIAL_STUDIO_CONFIG, type StudioConfig } from './data/studioConfig';

export default function App() {
  const [config, setConfig] = useState<StudioConfig>(INITIAL_STUDIO_CONFIG);
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookWithSelection = (selection?: string) => {
    if (selection) {
      setPreselectedService(selection);
    }
    scrollToSection('booking');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#261E1B]">
      <Navbar
        brandName={config.brandName}
        onBookClick={() => handleBookWithSelection()}
      />

      <main className="flex-1">
        <HeroSection
          brandName={config.brandName}
          heading={config.heroHeading}
          subheading={config.heroSubheading}
          heroImage={config.heroImage}
          onBookClick={() => handleBookWithSelection()}
          onExploreClick={() => scrollToSection('services')}
        />

        <AboutSection
          heading={config.aboutHeading}
          description={config.aboutDescription}
          secondaryNote={config.aboutSecondaryNote}
          aboutImage={config.aboutImage}
          onBookClick={() => handleBookWithSelection()}
        />

        <ServicesSection
          services={config.services}
          onBookService={(serviceName) => handleBookWithSelection(serviceName)}
        />

        <PackagesSection
          packages={config.packages}
          onBookPackage={(packageName) => handleBookWithSelection(packageName)}
        />

        <StaffSection staff={config.staff} />

        <WhyChooseUsSection />

        <GallerySection items={config.gallery} />

        <TestimonialsSection testimonials={config.testimonials} />

        <BookingSection
          services={config.services}
          packages={config.packages}
          preselectedService={preselectedService}
          contact={config.contact}
        />

        <ContactSection contact={config.contact} />
      </main>

      <Footer
        brandName={config.brandName}
        services={config.services}
        contact={config.contact}
        onSelectService={(serviceName) => handleBookWithSelection(serviceName)}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
      />

      <DemoCustomizerDrawer
        isOpen={isCustomizerOpen}
        config={config}
        onUpdateConfig={setConfig}
        onResetConfig={() => setConfig(INITIAL_STUDIO_CONFIG)}
        onClose={() => setIsCustomizerOpen(false)}
      />
    </div>
  );
}
