import { Home, Briefcase, Package, Grid3X3, Users, MessageCircle } from 'lucide-react';
import type { PageType } from '@/types';

interface DockProps {
  activePage: PageType;
  onPageChange: (page: PageType) => void;
  onContactClick: () => void;
}

const dockItems: { id: PageType; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Главная', icon: Home },
  { id: 'services', label: 'Услуги', icon: Briefcase },
  { id: 'packages', label: 'Пакеты', icon: Package },
  { id: 'cases', label: 'Кейсы', icon: Grid3X3 },
  { id: 'about', label: 'О нас', icon: Users },
];

export function Dock({ activePage, onPageChange, onContactClick }: DockProps) {
  return (
    <nav className="dock glass flex items-center justify-center p-2 md:p-4 gap-2">
  {dockItems.map((item) => {
    const Icon = item.icon;
    const isActive = activePage === item.id;
    
    return (
      <button
        key={item.id}
        onClick={() => onPageChange(item.id)}
        className={`dock-item flex items-center justify-center gap-2 
          p-3 md:px-4 md:py-2.5 ${isActive ? 'active' : ''}`} // p-3 для мобилы, md:px-4 для десктопа
      >
        <Icon className="w-5 h-5 min-w-[20px]" />
        <span className="hidden md:block text-sm font-medium whitespace-nowrap">
          {item.label}
        </span>
      </button>
    );
  })}
  
  <button
    onClick={onContactClick}
    className="dock-item flex items-center justify-center gap-2 
      p-3 md:px-6 md:py-2.5 ml-1 md:ml-4 
      bg-gradient-to-r from-[var(--stax-accent)] to-[#4d7aff] text-white border-none rounded-full"
  >
    <MessageCircle className="w-5 h-5 min-w-[20px]" />
    {/* На десктопе полный текст, на мобилке только иконка (или короткий текст) */}
    <span className="hidden md:block text-sm font-medium whitespace-nowrap">Обсудить проект</span>
    <span className="md:hidden text-[10px] font-bold uppercase tracking-tighter">GO!</span> 
  </button>
</nav>
  );
}