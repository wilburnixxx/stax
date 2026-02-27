import type { TeamMember } from '@/types';

interface TeamCardProps {
  member: TeamMember;
}

export function TeamCard({ member }: TeamCardProps) {
  return (
    <div className="flex flex-col items-center text-center p-4 glass-card group">
      <div className="w-20 h-20 rounded-full overflow-hidden mb-3 ring-2 ring-transparent group-hover:ring-[var(--stax-accent)] transition-all duration-300">
        <img
          src={member.avatar}
          alt={member.name}
          className="w-full h-full object-cover"
        />
      </div>
      <h4 className="text-sm font-semibold text-[var(--stax-text-primary)] mb-0.5">
        {member.name}
      </h4>
      <p className="text-xs text-[var(--stax-accent)] mb-1">
        {member.role}
      </p>
      <p className="text-xs text-[var(--stax-text-secondary)]">
        {member.description}
      </p>
    </div>
  );
}
