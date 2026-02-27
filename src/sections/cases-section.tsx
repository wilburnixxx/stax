import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { caseStudies } from '@/lib/data';
import { CaseCard } from '@/components/case-card';
import type { CaseStudy } from '@/types';

interface CasesSectionProps {
  onCaseClick: (caseStudy: CaseStudy) => void;
}

export function CasesSection({ onCaseClick }: CasesSectionProps) {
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
        const cards = gridRef.current.querySelectorAll('.case-card');
        gsap.fromTo(cards,
          { y: 50, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.04, duration: 0.5, ease: 'power2.out', delay: 0.2 }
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
        Наши кейсы
      </h2>

      {/* Cases Grid */}
      <div 
        ref={gridRef}
        className="flex-1 px-6 sm:px-12 overflow-y-auto"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-4">
          {caseStudies.map((caseStudy) => (
            <div key={caseStudy.id} className="case-card">
              <CaseCard 
                caseStudy={caseStudy} 
                onOpen={() => onCaseClick(caseStudy)} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
