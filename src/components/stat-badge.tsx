interface StatBadgeProps {
  icon: string;
  value: string;
  label: string;
}

export function StatBadge({ icon, value, label }: StatBadgeProps) {
  return (
    <div className="flex flex-col items-center gap-1 p-4 glass-card min-w-[120px]">
      <div className="w-8 h-8 flex items-center justify-center mb-1">
        <img 
          src={icon} 
          alt={label} 
          className="w-full h-full object-contain"
          onError={(e) => (e.currentTarget.style.display = 'none')} 
        />
      </div>
      
      <span className="text-2xl font-bold text-[var(--stax-accent)]">{value}</span>
      <span className="text-xs text-[var(--stax-text-secondary)] text-center">{label}</span>
    </div>
  );
}