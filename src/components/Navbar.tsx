import { useEffect, useState } from 'react';
import {
  ArrowRight,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ACADEMY_INFO } from '../data/academyData';
import { EnquiryPrefill, PageId, ThemeMode } from '../types';

interface NavbarProps {
  currentPage: PageId;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (page: PageId, prefill?: EnquiryPrefill) => void;
}

interface NavItem {
  id: PageId;
  label: string;
}

const NAV_LINKS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'courses', label: 'Courses' },
  { id: 'achievers', label: 'Achievers' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, theme, onToggleTheme, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Throttled scroll listener with requestAnimationFrame to prevent layout thrashing & jitter
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 20;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <div className="w-full select-none">
      {/* Top Institutional Utility Ribbon */}
      <div className="w-full bg-[#0F172A] text-slate-300 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 truncate">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D41922] shrink-0" aria-hidden="true" />
            <span className="font-medium text-slate-200 truncate">
              Admissions Open 2026–27 · NEET, JEE &amp; KCET
            </span>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <a
              href={ACADEMY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors font-medium"
              title="Call Academy Helpline"
            >
              <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">{ACADEMY_INFO.phoneDisplay}</span>
            </a>

            <div className="hidden md:flex items-center gap-1.5 text-slate-400">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{ACADEMY_INFO.locationDisplay}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header
        className={`sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow] duration-200 ${isScrolled
            ? 'bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-md shadow-xs border-b border-slate-200 dark:border-slate-800'
            : 'bg-white dark:bg-[#0B1220] border-b border-slate-200/80 dark:border-slate-800/80'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Brand Identity */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="group flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D41922] rounded-lg shrink-0"
            aria-label="Vision Academy Home"
          >
            <div className="shrink-0 flex items-center justify-center">
              <img
                src={ACADEMY_INFO.logoPath}
                alt="Vision Academy Logo"
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
              />
            </div>

            <div className="flex flex-col min-w-0">
              <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#0F172A] dark:text-white leading-none">
                VISION <span className="text-[#C81E1E] dark:text-red-400">ACADEMY</span>
              </span>

            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium whitespace-nowrap rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E] ${isActive
                      ? 'text-[#C81E1E] dark:text-red-400 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute left-3 right-3 -bottom-[1px] h-0.5 rounded-full bg-[#C81E1E] dark:bg-red-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E]"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {/* Single Primary Header CTA */}


            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E]"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 top-[64px] sm:top-[70px] bg-slate-900/50 backdrop-blur-xs z-30 lg:hidden"
                aria-hidden="true"
              />

              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-full left-0 right-0 z-40 bg-white dark:bg-[#0F172A] border-b border-slate-200 dark:border-slate-800 shadow-xl px-5 py-5 space-y-4 lg:hidden max-h-[calc(100vh-80px)] overflow-y-auto"
              >
                <div className="space-y-1">
                  {NAV_LINKS.map((item) => {
                    const isActive = currentPage === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleLinkClick(item.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                            ? 'bg-red-50 dark:bg-red-950/40 text-[#C81E1E] dark:text-red-400 font-semibold'
                            : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                          }`}
                      >
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>


              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
