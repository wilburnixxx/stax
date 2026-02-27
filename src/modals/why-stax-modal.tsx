import { X } from 'lucide-react';
import { whyStaxPoints } from '@/lib/data';

interface WhyStaxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WhyStaxModal({ isOpen, onClose }: WhyStaxModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content max-w-xl" 
        onClick={e => e.stopPropagation()}
        style={{ background: 'rgba(17, 19, 24, 0.95)' }}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[var(--stax-text-primary)]">
              Почему выбирают STAX?
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5 text-[var(--stax-text-secondary)]" />
            </button>
          </div>

          <div className="space-y-4">
            {whyStaxPoints.map((point, idx) => (
              <div
                key={idx}
                className="flex gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
              >
                <span className="text-3xl">{point.icon}</span>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--stax-text-primary)] mb-1">
                    {point.title}
                  </h3>
                  <p className="text-sm text-[var(--stax-text-secondary)]">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-[var(--stax-accent)]/20 to-transparent border border-[var(--stax-accent)]/30">
            <p className="text-[var(--stax-text-primary)] font-medium text-center">
              HUMAN × AI = Результат в кубе
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
