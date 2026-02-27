import { GlassCard } from './glass-card';
import type { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
  onDetails: () => void;
}

export function ServiceCard({ service, onDetails }: ServiceCardProps) {
  return (
    <GlassCard className="p-5 flex flex-col h-full">
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-[var(--stax-text-primary)] mb-2">
          {service.title}
        </h3>
        <p className="text-sm text-[var(--stax-text-secondary)] mb-4 line-clamp-2">
          {service.description}
        </p>
        <p className="text-[var(--stax-accent)] font-semibold text-lg">
          {service.price}
        </p>
      </div>
      <button
        onClick={onDetails}
        className="glass-btn w-full mt-4 text-sm py-2.5"
      >
        Подробнее
      </button>
    </GlassCard>
  );
}
