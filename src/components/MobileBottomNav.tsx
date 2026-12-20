import { Droplets, FlaskConical, Info, Mail } from 'lucide-react';
import { PageRoute } from '../types';

interface MobileBottomNavProps {
  currentPage: PageRoute;
  activeSection: string | null;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function MobileBottomNav({
  currentPage,
  activeSection,
  onNavigate,
}: MobileBottomNavProps) {
  const items = [
    {
      key: 'water',
      label: 'Water',
      icon: Droplets,
      active: currentPage === 'home' && activeSection !== 'ingredients',
      action: () => onNavigate('home'),
    },
    {
      key: 'science',
      label: 'Science',
      icon: FlaskConical,
      active: currentPage === 'home' && activeSection === 'ingredients',
      action: () => onNavigate('home', 'ingredients'),
    },
    {
      key: 'about',
      label: 'About',
      icon: Info,
      active: currentPage === 'about',
      action: () => onNavigate('about'),
    },
    {
      key: 'contact',
      label: 'Contact',
      icon: Mail,
      active: currentPage === 'contact',
      action: () => onNavigate('contact'),
    },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden pb-safe bg-surface/95 backdrop-blur-xl border-t border-surface-container-high/60 shadow-[0_-1px_8px_rgba(107,15,46,0.06)]"
    >
      <div className="flex justify-around items-center h-14 px-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              type="button"
              onClick={item.action}
              className={`flex flex-col items-center justify-center gap-0.5 w-16 h-11 rounded-lg transition-colors cursor-pointer ${
                item.active
                  ? 'text-primary-container'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-semibold tracking-[0.04em]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
