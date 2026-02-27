import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { packages } from '@/lib/data';
import { PackageCard } from '@/components/package-card';
import type { Package } from '@/types';

interface PackagesSectionProps {
  onPackageClick: (pkg: Package) => void;
}

export function PackagesSection({ onPackageClick }: PackagesSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.1 }
      );

      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.package-card');
        gsap.fromTo(cards,
          { y: 60, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.06, duration: 0.5, ease: 'power2.out', delay: 0.2 }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="section-container pt-20 pb-32">
      {/* Title */}
      <h2 
        ref={titleRef}
        className="text-3xl sm:text-4xl font-bold text-[var(--stax-text-primary)] px-6 sm:px-12 mb-8"
      >
        Готовые пакеты
      </h2>

      {/* Packages Grid */}
      <div 
        ref={gridRef}
        className="flex-1 px-6 sm:px-12 overflow-y-auto"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 pb-4">
          {packages.map((pkg) => (
            <div key={pkg.id} className="package-card">
              <PackageCard 
                package={pkg} 
                onDetails={() => onPackageClick(pkg)} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
