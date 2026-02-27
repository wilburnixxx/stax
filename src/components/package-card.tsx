import { GlassCard } from './glass-card';
import type { Package } from '@/types';
import { Check } from 'lucide-react';

interface PackageCardProps {
  package: Package;
  onDetails: () => void;
}

export function PackageCard({ package: pkg, onDetails }: PackageCardProps) {
  return (
    <GlassCard className="p-5 flex flex-col h-full">
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-[var(--stax-text-primary)] mb-2">
          {pkg.title}
        </h3>
        <p className="text-[var(--stax-accent)] font-semibold text-xl mb-4">
          {pkg.price}
        </p>
        <p className="text-sm text-[var(--stax-text-secondary)] mb-4">
          {pkg.description}
        </p>
        <ul className="space-y-2">
          {pkg.features.slice(0, 4).map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-[var(--stax-text-secondary)]">
              <Check className="w-4 h-4 text-[var(--stax-accent)] mt-0.5 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
          {pkg.features.length > 4 && (
            <li className="text-sm text-[var(--stax-text-secondary)]">
              +{pkg.features.length - 4} еще
            </li>
          )}
        </ul>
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
