import { useState } from 'react';
import type { PageType, Service, Package, CaseStudy } from '@/types';
import { ThemeProvider } from '@/hooks/use-theme';
import { NoiseOverlay } from '@/components/noise-overlay';
import { Dock } from '@/components/dock';
import { HeroSection } from '@/sections/hero-section';
import { ServicesSection } from '@/sections/services-section';
import { PackagesSection } from '@/sections/packages-section';
import { CasesSection } from '@/sections/cases-section';
import { AboutSection } from '@/sections/about-section';
import { ContactModal } from '@/modals/contact-modal';
import { ServiceDetailModal } from '@/modals/service-detail-modal';
import { PackageDetailModal } from '@/modals/package-detail-modal';
import { CaseDetailModal } from '@/modals/case-detail-modal';
import { WhyStaxModal } from '@/modals/why-stax-modal';
import AnimatedGradientBackground from "@/components/ui/animated-gradient-background";
import { PriceRoulette } from './components/PriceRoulette'

// Импорты наших приколюх
import { SarcasticCursor } from './components/SarcasticCursor';
import { HackerTerminal } from './components/HackerTerminal';
import { useKonamiCode } from './hooks/useKonamiCode';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isWhyStaxOpen, setIsWhyStaxOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [isRouletteOpen, setIsRouletteOpen] = useState(false);
  const { isTriggered, setIsTriggered } = useKonamiCode('stax');
  const handlePageChange = (page: PageType) => setCurrentPage(page);
  const handleServiceClick = (service: Service) => setSelectedService(service);
  const handlePackageClick = (pkg: Package) => setSelectedPackage(pkg);
  const handleCaseClick = (caseStudy: CaseStudy) => setSelectedCase(caseStudy);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HeroSection onWhyStaxClick={() => setIsWhyStaxOpen(true)} />;
      case 'services':
  return (
    <ServicesSection 
      onServiceClick={handleServiceClick} 
      onPriceClick={() => setIsRouletteOpen(true)} // Добавляем эту строку
    />
  );
      case 'packages': return <PackagesSection onPackageClick={handlePackageClick} />;
      case 'cases': return <CasesSection onCaseClick={handleCaseClick} />;
      case 'about': return <AboutSection />;
      default: return <HeroSection onWhyStaxClick={() => setIsWhyStaxOpen(true)} />;
      
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#030303]">
      {/* Фон и визуальные эффекты */}
      <div className="fixed inset-0 z-0"><AnimatedGradientBackground /></div>
      <div className="fixed inset-0 z-[1] pointer-events-none opacity-30"><NoiseOverlay /></div>

      {/* Основной интерфейс */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <main className="flex-grow">{renderPage()}</main>
        <Dock 
          activePage={currentPage} 
          onPageChange={handlePageChange}
          onContactClick={() => setIsContactOpen(true)}
        />
      </div>

      {/* Модалки */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <WhyStaxModal isOpen={isWhyStaxOpen} onClose={() => setIsWhyStaxOpen(false)} />
      
      <ServiceDetailModal 
        service={selectedService} 
        isOpen={!!selectedService} 
        onClose={() => setSelectedService(null)} 
        onContact={() => setIsContactOpen(true)} 
      />

      <PackageDetailModal 
        package={selectedPackage} 
        isOpen={!!selectedPackage} 
        onClose={() => setSelectedPackage(null)} 
        onContact={() => setIsContactOpen(true)} 
      />

      <CaseDetailModal 
        caseStudy={selectedCase} 
        isOpen={!!selectedCase} 
        onClose={() => setSelectedCase(null)} 
        onContact={() => setIsContactOpen(true)} 
      />

      <HackerTerminal isOpen={isTriggered} onClose={() => setIsTriggered(false)} />
        {/* НАША РУЛЕТКА */}
<PriceRoulette 
  isOpen={isRouletteOpen} 
  onClose={() => setIsRouletteOpen(false)} 
  onFinal={() => {
    setIsRouletteOpen(false); // Закрываем рулетку
    setIsContactOpen(true);   // Сразу открываем форму заказа
  }} 
/>
      <SarcasticCursor />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;