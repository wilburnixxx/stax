import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { services } from '@/lib/data';
import { ServiceCard } from '@/components/service-card';
import type { Service } from '@/types';

interface ServicesSectionProps {
  onServiceClick: (service: Service) => void;
  onPriceClick: () => void; // Добавляем новый пропс для рулетки
}

type CategoryType = 'all' | 'content' | 'advertising' | 'ai-it';

const categories: { id: CategoryType; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'content', label: 'Контент и маркетинг' },
  { id: 'ai-it', label: 'IT+AI' },
];

export function ServicesSection({ onServiceClick, onPriceClick }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(s => s.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.1 }
      );

      gsap.fromTo(tabsRef.current,
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.2 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.service-card');
        gsap.killTweensOf(cards);
        gsap.fromTo(cards,
          { opacity: 0, y: 30, scale: 0.98 },
          { 
            opacity: 1, 
            y: 0, 
            scale: 1, 
            stagger: 0.05, 
            duration: 0.4, 
            ease: 'power2.out',
            delay: gsap.getProperty(titleRef.current, "opacity") === 0 ? 0.4 : 0 
          }
        );
      }
    }, containerRef);
    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <div ref={containerRef} className="section-container pt-20 pb-32">
      {/* Title */}
      <h2 
        ref={titleRef}
        className="text-3xl sm:text-4xl font-bold text-[var(--stax-text-primary)] px-6 sm:px-12 mb-6"
      >
        Что мы делаем
      </h2>

      {/* Контейнер для Табов и Кнопки */}
      <div 
        ref={tabsRef}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 sm:px-12 mb-8"
      >
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`glass-tab ${activeCategory === cat.id ? 'active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* КНОПКА РУЛЕТКИ */}
        <button 
          onClick={onPriceClick}
          className="group relative flex items-center gap-2 px-5 py-2.5 bg-[#4d7aff]/10 border border-[#4d7aff]/30 rounded-full hover:border-[#4d7aff] transition-all duration-300 shadow-[0_0_20px_rgba(77,122,255,0.1)] active:scale-95"
        >
          <span className="text-lg group-hover:rotate-12 transition-transform"></span>
          <span className="text-sm font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Развлекуха (слоты)
          </span>
          <div className="absolute inset-0 rounded-full bg-[#4d7aff]/5 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      </div>

      {/* Services Grid */}
      <div ref={gridRef} className="flex-1 px-6 sm:px-12 overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-4">
          {filteredServices.map((service) => (
            <div key={service.id} className="service-card">
              <ServiceCard 
                service={service} 
                onDetails={() => onServiceClick(service)} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}