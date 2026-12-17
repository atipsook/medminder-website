import { useEffect, useState, useCallback } from 'react';
import { Home, Zap, HelpCircle, Info } from 'lucide-react';
import { useLanguage } from '../i18n';

interface NavItem {
  id: string;
  href: string;
  icon: React.ElementType;
  labelKey: 'home' | 'features' | 'howItWorks' | 'faq';
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home',         href: '#home',         icon: Home,        labelKey: 'home' },
  { id: 'features',     href: '#features',     icon: Zap,         labelKey: 'features' },
  { id: 'how-it-works', href: '#how-it-works', icon: Info,        labelKey: 'howItWorks' },
  { id: 'faq',          href: '#faq',          icon: HelpCircle,  labelKey: 'faq' },
];

const BottomNav = () => {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState('home');

  // Track which section is in view
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((n) => n.id);

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry that is most visible
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNav = useCallback((href: string) => {
    // Scroll to section AND jump to very top of page first so the
    // section anchor always starts at the top of the viewport.
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (!target) {
      // Not on the home page (e.g. /privacy): go back to the section there
      window.location.href = '/' + href;
      return;
    }

    // Instantly snap to top, then smooth-scroll to section
    window.scrollTo({ top: 0, behavior: 'instant' });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }, []);

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
      role="navigation"
      aria-label="Bottom navigation"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex items-stretch h-16">
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          const Icon = item.icon;
          const label = t[item.labelKey];

          return (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => { e.preventDefault(); handleNav(item.href); }}
              className={`flex-1 flex flex-col items-center justify-center gap-0.5 transition-all duration-200 relative
                ${isActive ? 'text-primary' : 'text-gray-400 active:text-primary'}`}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
            >
              {/* Active pill indicator */}
              {isActive && (
                <span
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-b-full"
                  aria-hidden="true"
                />
              )}

              <span
                className={`flex items-center justify-center w-9 h-7 rounded-xl transition-all duration-200
                  ${isActive ? 'bg-primary-50 scale-105' : 'bg-transparent'}`}
              >
                <Icon
                  className={`transition-all duration-200 ${isActive ? 'w-5 h-5' : 'w-4.5 h-4.5 w-[18px] h-[18px]'}`}
                  aria-hidden="true"
                  strokeWidth={isActive ? 2.2 : 1.8}
                />
              </span>

              <span className={`text-[10px] font-medium leading-none transition-all duration-200 ${isActive ? 'text-primary font-semibold' : 'text-gray-400'}`}>
                {/* Shorten "How It Works" to fit */}
                {item.labelKey === 'howItWorks' ? 'How It Works' : label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
