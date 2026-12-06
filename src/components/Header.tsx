import React, { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { COMPANY_INFO, NAV_ITEMS, PageRoute } from '../data/poolJokerData';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
      setScrollProgress(progress);
      setIsScrolled(scrollTop > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const handleNavClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  const centerNavItems = NAV_ITEMS.filter((item) => item.id !== 'quote');

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E5E7EB] shadow-xs'
          : 'bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E5E7EB]'
      }`}
    >
      {/* Subtle scroll progress bar along top edge */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[3px] bg-[#E5E7EB]/60"
      >
        <div
          className="h-full bg-[#0095F6] transition-[width] duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#111827] hover:text-[#0095F6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0095F6] rounded-md cursor-pointer"
        >
          {COMPANY_INFO.shortName}
        </button>

        {/* Zone 2: Clean Single-Row Page Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {centerNavItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0095F6] rounded-md ${
                  isActive
                    ? 'text-[#111827] font-semibold'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-[#0095F6] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA Button + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('quote')}
            aria-current={currentPage === 'quote' ? 'page' : undefined}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0095F6] ${
              currentPage === 'quote'
                ? 'bg-[#EAB308] text-[#111827] ring-2 ring-[#0095F6] ring-offset-2'
                : 'bg-[#FACC15] hover:bg-[#EAB308] text-[#111827]'
            }`}
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E5E7EB] text-[#111827] hover:bg-[#F5F7FA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0095F6]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFFFFF] border-t border-[#E5E7EB] shadow-lg">
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors flex items-center justify-between cursor-pointer ${
                    item.id === 'quote'
                      ? 'bg-[#FACC15] text-[#111827] font-semibold mt-2 justify-center'
                      : isActive
                        ? 'bg-[#F5F7FA] text-[#111827] font-semibold border border-[#E5E7EB]'
                        : 'text-[#4B5563] hover:bg-[#F5F7FA] hover:text-[#111827]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && item.id !== 'quote' && (
                    <span
                      aria-hidden="true"
                      className="w-5 h-0.5 rounded-full bg-[#0095F6]"
                    />
                  )}
                </button>
              );
            })}
            <a
              href={COMPANY_INFO.phoneHref}
              className="mt-2 w-full px-4 py-3 rounded-lg border border-[#E5E7EB] text-[#111827] font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#F5F7FA] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#0095F6]" aria-hidden="true" />
              <span>Call {COMPANY_INFO.phoneDisplay}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
