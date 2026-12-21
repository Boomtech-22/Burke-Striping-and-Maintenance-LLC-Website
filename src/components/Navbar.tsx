import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { PageId } from '../types';
import { BUSINESS_INFO, IMAGES, NAV_ITEMS } from '../data/siteContent';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-zinc-950/95 backdrop-blur-sm border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark + single clean wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="inline-flex items-center gap-3 font-display text-lg sm:text-xl font-bold tracking-tight text-white hover:text-yellow-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400 cursor-pointer"
        >
          <img
            src={IMAGES.logo}
            alt="Burke Striping and Maintenance, LLC logo"
            className="h-11 sm:h-12 w-11 sm:w-12 rounded object-cover bg-black border border-zinc-800 shrink-0"
          />
          <span>{BUSINESS_INFO.shortName}</span>
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400 cursor-pointer ${
                  isActive
                    ? 'text-yellow-400'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-0.5 bg-yellow-400 transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 cursor-pointer"
          >
            Request Estimate
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-zinc-200 hover:text-white hover:bg-zinc-800 transition-colors focus-visible:outline-2 focus-visible:outline-yellow-400 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-zinc-950 border-t border-zinc-800 px-4 pt-3 pb-6 space-y-2"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-3 py-3 rounded-md text-base font-medium transition-colors min-h-[44px] flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-zinc-900 text-yellow-400'
                      : 'text-zinc-200 hover:bg-zinc-900 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-4 bg-yellow-400 rounded-xs" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-zinc-800 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="w-full px-5 py-3 text-sm font-semibold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors min-h-[44px] cursor-pointer"
            >
              Request an Estimate
            </button>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="w-full px-5 py-3 text-sm font-medium text-zinc-200 bg-zinc-900 border border-zinc-800 rounded-md hover:bg-zinc-800 transition-colors min-h-[44px] inline-flex items-center justify-center gap-2 tabular-nums"
            >
              <Phone className="w-4 h-4 text-yellow-400" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
