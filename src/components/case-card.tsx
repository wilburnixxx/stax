import type { CaseStudy } from '@/types';

interface CaseCardProps {
  caseStudy: CaseStudy;
  onOpen: () => void;
}

export function CaseCard({ caseStudy, onOpen }: CaseCardProps) {
  return (
    <div
      onClick={onOpen}
      className="relative rounded-2xl overflow-hidden cursor-pointer group aspect-[4/3]"
    >
      <img
        src={caseStudy.image}
        alt={caseStudy.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <span className="text-xs text-[var(--stax-accent)] font-medium mb-1 block">
          {caseStudy.category}
        </span>
        <h3 className="text-lg font-semibold text-white mb-1">
          {caseStudy.title}
        </h3>
        <p className="text-sm text-white/70 line-clamp-1">
          {caseStudy.description}
        </p>
      </div>
      <div className="absolute inset-0 bg-[var(--stax-accent)]/0 group-hover:bg-[var(--stax-accent)]/10 transition-colors duration-300" />
    </div>
  );
}
