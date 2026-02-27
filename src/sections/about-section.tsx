import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { teamMembers } from '@/lib/data';
import { TeamCard } from '@/components/team-card';
import { MapPin, Phone, Mail, Instagram, Send, MessageCircle } from 'lucide-react';

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.1 }
      );

      if (teamRef.current) {
        const cards = teamRef.current.querySelectorAll('.team-card');
        gsap.fromTo(cards,
          { y: 40, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.03, duration: 0.4, ease: 'power2.out', delay: 0.2 }
        );
      }

      gsap.fromTo(contactRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.5 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const teamByCategory = {
    creative: teamMembers.filter(m => m.category === 'creative'),
    marketing: teamMembers.filter(m => m.category === 'marketing'),
    tech: teamMembers.filter(m => m.category === 'tech'),
    management: teamMembers.filter(m => m.category === 'management'),
  };

  const categoryLabels: Record<string, string> = {
    creative: 'Креатив',
    marketing: 'Маркетинг',
    tech: 'Tech & Data',
    management: 'Управление',
  };

  return (
    <div ref={containerRef} className="section-container pt-20 pb-32 overflow-y-auto">
      {/* Title */}
      <h2 
        ref={titleRef}
        className="text-3xl sm:text-4xl font-bold text-[var(--stax-text-primary)] px-6 sm:px-12 mb-8"
      >
        Наша команда
      </h2>

      {/* Team Grid */}
      <div 
        ref={teamRef}
        className="px-6 sm:px-12 mb-12"
      >
        {Object.entries(teamByCategory).map(([category, members]) => (
          <div key={category} className="mb-8">
            <h3 className="text-lg font-semibold text-[var(--stax-text-secondary)] mb-4">
              {categoryLabels[category]}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {members.map((member) => (
                <div key={member.id} className="team-card">
                  <TeamCard member={member} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Contact Section */}
      <div 
        ref={contactRef}
        className="px-6 sm:px-12"
      >
        <h3 className="text-xl font-semibold text-[var(--stax-text-primary)] mb-6">
          Контакты
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Address */}
          <div className="glass-card p-5 flex items-start gap-4">
            <div className="p-3 rounded-full bg-[var(--stax-accent)]/20">
              <MapPin className="w-5 h-5 text-[var(--stax-accent)]" />
            </div>
            <div>
              <p className="text-sm text-[var(--stax-text-secondary)] mb-1">Адрес</p>
              <p className="text-[var(--stax-text-primary)]">Алматы, Казахстан</p>
            </div>
          </div>

          {/* Phone */}
          <div className="glass-card p-5 flex items-start gap-4">
            <div className="p-3 rounded-full bg-[var(--stax-accent)]/20">
              <Phone className="w-5 h-5 text-[var(--stax-accent)]" />
            </div>
            <div>
              <p className="text-sm text-[var(--stax-text-secondary)] mb-1">Телефон</p>
              <p className="text-[var(--stax-text-primary)]">+7 (702) 791-04-64</p>
            </div>
          </div>

          {/* Email */}
          <div className="glass-card p-5 flex items-start gap-4">
            <div className="p-3 rounded-full bg-[var(--stax-accent)]/20">
              <Mail className="w-5 h-5 text-[var(--stax-accent)]" />
            </div>
            <div>
              <p className="text-sm text-[var(--stax-text-secondary)] mb-1">Email</p>
              <p className="text-[var(--stax-text-primary)]">staxagency.info@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-8">
          <a
            href="https://instagram.com/noagency.stax"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-[var(--stax-accent)]/20 hover:scale-110 transition-all"
          >
            <Instagram className="w-5 h-5 text-[var(--stax-text-primary)]" />
          </a>
          <a
            href="https://t.me/staxmanager"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-[var(--stax-accent)]/20 hover:scale-110 transition-all"
          >
            <Send className="w-5 h-5 text-[var(--stax-text-primary)]" />
          </a>
          <a
            href="https://wa.me/77027910464"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-[var(--stax-accent)]/20 hover:scale-110 transition-all"
          >
            <MessageCircle className="w-5 h-5 text-[var(--stax-text-primary)]" />
          </a>
        </div>

        {/* Footer */}
        <div className="text-center pt-8 border-t border-white/10">
          <p className="text-sm text-[var(--stax-text-secondary)]">
            © 2026 STAX. Все права защищены.
          </p>
          <p className="text-xs text-[var(--stax-text-secondary)] mt-2">
            Первое AI-native digital-агентство в Казахстане
          </p>
        </div>
      </div>
    </div>
  );
}
