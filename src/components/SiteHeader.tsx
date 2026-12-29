import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types';
import { NAV_ITEMS, PROPERTY } from '../data/siteData';

interface SiteHeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function SiteHeader({ currentRoute, onNavigate }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentRoute]);

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    setMenuOpen(false);
  };

  const navLinks = NAV_ITEMS.filter((item) => item.route !== 'contact');

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E5E4DF]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-14 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="font-display text-2xl font-semibold tracking-tight text-[#141413] whitespace-nowrap shrink-0"
        >
          {PROPERTY.name}
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {navLinks.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                className={`text-sm whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b ${
                  active
                    ? 'text-[#141413] font-medium border-[#1E3A2F]'
                    : 'text-[#52524E] border-transparent hover:text-[#141413] hover:border-[#CECCC4]'
                }`}
              >
                {item.shortLabel}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (plus mobile menu trigger) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentRoute === 'contact'
                ? 'bg-[#141413] text-[#FAFAF8]'
                : 'bg-[#1E3A2F] text-[#FAFAF8] hover:bg-[#162B23]'
            }`}
          >
            Inquire Now
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#141413] border border-[#E5E4DF] bg-[#FFFFFF] cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#E5E4DF] bg-[#FAFAF8]">
          <nav className="max-w-[1200px] mx-auto px-5 py-4 flex flex-col" aria-label="Mobile">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={`#${item.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.route);
                  }}
                  className={`py-3 text-base border-b border-[#E5E4DF] last:border-b-0 flex items-center justify-between ${
                    active ? 'text-[#1E3A2F] font-semibold' : 'text-[#141413]'
                  }`}
                >
                  <span>{item.fullLabel}</span>
                  {active && <span className="text-xs text-[#6E6D67]">Current</span>}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
