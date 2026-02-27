import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { stats, techBadges } from '@/lib/data';
import { StatBadge } from '@/components/stat-badge';
import { TechBadge } from '@/components/tech-badge';
import { ThemeToggle } from '@/components/theme-toggle';

interface HeroSectionProps {
  onWhyStaxClick: () => void;
}

export function HeroSection({ onWhyStaxClick }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Headline animation - word by word
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        tl.fromTo(words, 
          { opacity: 0, y: 24, rotateX: 18 },
          { opacity: 1, y: 0, rotateX: 0, stagger: 0.04, duration: 0.6 },
          0.2
        );
      }

      // Subheadline
      tl.fromTo(subheadlineRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5 },
        0.6
      );

      // CTA button
      tl.fromTo(ctaRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)' },
        0.8
      );

      // Stats
      tl.fromTo(statsRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.5 },
        1
      );

      // Badges
      tl.fromTo(badgesRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.5 },
        1.1
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="section-container">
      {/* Logo */}
      <div className="absolute top-[4vh] left-[4vw] z-10">
        <span className="text-2xl font-bold text-[var(--stax-text-primary)] tracking-tight">
          STAX
        </span>
      </div>

      {/* Theme Toggle */}
      <div className="absolute top-[4vh] right-[4vw] z-10">
        <ThemeToggle />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-8">
        {/* Headline */}
        <h1 
          ref={headlineRef}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-center text-[var(--stax-text-primary)] max-w-4xl mb-6"
          style={{ perspective: '1000px' }}
        >
          <span className="word inline-block">Ваш</span>{' '}
          <span className="word inline-block">смысл</span>{' '}
          <span className="word inline-block">-</span>{' '}
          <span className="word inline-block">в</span>{' '}
          <span className="word inline-block">широкие</span>{' '}
          <span className="word inline-block text-[var(--stax-accent)]">массы</span>
        </h1>

        {/* Subheadline */}
        <p 
          ref={subheadlineRef}
          className="text-base sm:text-lg text-center text-[var(--stax-text-secondary)] max-w-2xl mb-8 px-4"
        >
          Ваш Digital-партнер полного цикла. 
          Стратегии, бренды, визуал, реклама и AI-решения
        </p>

        {/* CTA Button */}
        <button
          ref={ctaRef}
          onClick={onWhyStaxClick}
          className="glass-btn text-base px-8 py-4"
        >
          Почему выбирают STAX?
        </button>

        {/* Stats */}
        <div 
          ref={statsRef}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-12"
        >
          {stats.map((stat, idx) => (
            <StatBadge key={idx} {...stat} />
          ))}
        </div>

        {/* Tech Badges */}
        <div 
          ref={badgesRef}
          className="flex flex-wrap justify-center gap-3 mt-8"
        >
          {techBadges.map((badge, idx) => (
            <TechBadge key={idx} {...badge} />
          ))}
        </div>
      </div>
    </div>
  );
}
