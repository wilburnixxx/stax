interface TechBadgeProps {
  label: string;
  icon?: string;
}

export function TechBadge({ label, icon }: TechBadgeProps) {
  return (
    <div className="tech-badge">
      {icon && <span>{icon}</span>}
      <span>{label}</span>
    </div>
  );
}
