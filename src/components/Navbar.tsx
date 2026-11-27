import {useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  GraduationCap,
  LogOut,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {ACADEMY_INFO, getWhatsAppUrl} from '../data/academyData';
import {useAuth} from '../context/AuthContext';
import {EnquiryPrefill, PageId, ThemeMode} from '../types';

interface NavbarProps {
  currentPage: PageId;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (page: PageId, prefill?: EnquiryPrefill) => void;
}

interface NavItem {
  id: PageId;
  label: string;
  badge?: string;
}

const NAV_LINKS: NavItem[] = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About Us'},
  {id: 'courses', label: 'Courses'},
  {id: 'programs', label: 'Programs'},
  {id: 'gallery', label: 'Gallery'},
  {id: 'admission', label: 'Admission', badge: 'Apply'},
];

export function Navbar({currentPage, theme, onToggleTheme, onNavigate}: NavbarProps) {
  const {user, logout, openAuthModal} = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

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

    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close user dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };

    if (userMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [userMenuOpen]);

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
    setUserMenuOpen(false);
    onNavigate(page);
  };

  return (
    <div className="w-full select-none">
      {/* Topmost Brand Gradient Accent Line */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#B91C1C] via-[#F59E0B] to-[#0EA5E9]"
      />

      {/* Top Institutional Utility Ribbon: Natural flow, scrolls away smoothly without height recalculation */}
      <div className="w-full bg-slate-900 text-slate-200 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between text-xs tracking-tight">
          {/* Announcement highlight */}
          <div className="flex items-center gap-2 truncate">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#D41922] text-white shadow-xs shrink-0">
              <Sparkles className="w-2.5 h-2.5 animate-pulse" />
              <span>Admissions 2026-27</span>
            </span>
            <span className="hidden md:inline-block text-slate-400">·</span>
            <span className="hidden md:inline-block font-medium text-slate-300 truncate">
              NEET, JEE & KCET Long-Term & Crash Course Batches
            </span>
          </div>

          {/* Quick Contact & Location links */}
          <div className="flex items-center gap-4 sm:gap-6 shrink-0 text-slate-300">
            <a
              href={ACADEMY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors font-semibold"
              title="Call Academy Helpline"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{ACADEMY_INFO.phoneDisplay}</span>
            </a>

            <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>{ACADEMY_INFO.locationDisplay}</span>
            </div>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Glassmorphic Navigation Bar: Strictly constant height, zero layout shift */}
      <header
        className={`sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow] duration-200 ${
          isScrolled
            ? 'bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-md shadow-md shadow-slate-900/5 dark:shadow-black/25 border-b border-slate-200/90 dark:border-slate-800/90'
            : 'bg-white/90 dark:bg-[#0B1220]/90 backdrop-blur-md border-b border-slate-200/70 dark:border-slate-800/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-3 lg:gap-6">
          {/* Zone 1: Premium Brand & Logo Identity */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="group flex items-center gap-2.5 sm:gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D41922] rounded-xl transition-transform active:scale-[0.98] shrink-0"
            aria-label="Vision Academy Home"
          >
            {/* Logo Mark Container */}
            <div className="relative shrink-0 flex items-center justify-center p-1 rounded-xl sm:rounded-2xl bg-gradient-to-br from-white to-sky-50 dark:from-white dark:to-slate-100 border border-slate-200/80 dark:border-slate-200 shadow-xs group-hover:shadow-md transition-shadow">
              <img
                src={ACADEMY_INFO.logoPath}
                alt="Vision Academy Logo"
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain"
              />
            </div>

            {/* Typography Identity */}
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1">
                <span className="font-display font-black text-base sm:text-lg lg:text-xl tracking-tight text-slate-900 dark:text-white leading-none">
                  VISION
                </span>
                <span className="font-display font-black text-base sm:text-lg lg:text-xl tracking-tight bg-gradient-to-r from-[#D41922] to-[#EA580C] bg-clip-text text-transparent leading-none">
                  ACADEMY
                </span>
              </div>
              <div className="flex items-center gap-1 sm:gap-1.5 mt-0.5">
                <span className="text-[9px] sm:text-[10px] font-bold tracking-wider uppercase text-slate-600 dark:text-slate-300 truncate">
                  NEET · JEE · KCET
                </span>
                <span className="hidden sm:inline text-slate-300 dark:text-slate-600 text-xs">|</span>
                <span className="hidden sm:inline text-[9px] sm:text-[10px] font-semibold text-amber-600 dark:text-amber-400 whitespace-nowrap">
                  Chitradurga
                </span>
              </div>
            </div>
          </button>

          {/* Zone 2: Navigation Links Pill Dock */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 p-1 rounded-full bg-slate-100/70 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 backdrop-blur-xs shadow-2xs"
          >
            {NAV_LINKS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3 xl:px-4 py-1.5 xl:py-2 text-xs xl:text-sm font-semibold whitespace-nowrap rounded-full transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D41922] flex items-center gap-1.5 ${
                    isActive
                      ? 'text-white font-bold'
                      : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-white/80 dark:hover:bg-slate-700/60'
                  }`}
                >
                  {/* Floating active pill */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      aria-hidden="true"
                      transition={{type: 'spring', stiffness: 500, damping: 35}}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] shadow-xs -z-10"
                    />
                  )}

                  <span className="relative z-10">{item.label}</span>

                  {item.badge && (
                    <span
                      className={`relative z-10 text-[8px] xl:text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-white text-[#D41922]'
                          : 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700/60'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Actions Hub */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-amber-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D41922]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.div
                    key="moon"
                    initial={{rotate: -90, opacity: 0}}
                    animate={{rotate: 0, opacity: 1}}
                    exit={{rotate: 90, opacity: 0}}
                    transition={{duration: 0.12}}
                  >
                    <Sun className="w-4 h-4 text-amber-300" aria-hidden="true" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="sun"
                    initial={{rotate: 90, opacity: 0}}
                    animate={{rotate: 0, opacity: 1}}
                    exit={{rotate: -90, opacity: 0}}
                    transition={{duration: 0.12}}
                  >
                    <Moon className="w-4 h-4 text-slate-700" aria-hidden="true" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            {/* User Authentication Pill / Profile Button */}
            {user ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 sm:gap-2 pl-1.5 pr-2.5 sm:pr-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#D41922] transition-colors"
                >
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-tr from-[#B91C1C] to-[#D41922] text-white flex items-center justify-center text-xs font-black shadow-xs">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:inline text-xs font-bold text-slate-800 dark:text-slate-200 max-w-[80px] xl:max-w-[100px] truncate">
                    {user.name}
                  </span>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-xl py-2 z-50 text-xs">
                    <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800">
                      <p className="font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                      <p className="text-[11px] text-slate-500 font-mono mt-0.5">{user.phone}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        logout();
                      }}
                      className="w-full text-left px-3.5 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 flex items-center gap-2 font-bold transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 text-xs font-bold rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-slate-900 hover:bg-slate-200/80 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <User className="w-3.5 h-3.5 text-amber-500" />
                <span>Sign In</span>
              </button>
            )}

            {/* Contact Us CTA */}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 xl:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white rounded-full bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 shadow-xs hover:shadow-md hover:shadow-red-600/20 active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D41922]"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D41922]"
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

        {/* Mobile Drawer Menu: Anchored directly below sticky navbar */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              {/* Backdrop Overlay */}
              <motion.div
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                exit={{opacity: 0}}
                transition={{duration: 0.15}}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 top-[64px] sm:top-[70px] bg-slate-900/60 backdrop-blur-xs z-30 lg:hidden"
                aria-hidden="true"
              />

              {/* Drawer Sheet */}
              <motion.div
                initial={{opacity: 0, y: -8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -8}}
                transition={{duration: 0.15, ease: [0.16, 1, 0.3, 1]}}
                className="absolute top-full left-0 right-0 z-40 bg-white/98 dark:bg-[#0F172A]/98 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 shadow-2xl px-5 py-5 space-y-4 lg:hidden max-h-[calc(100vh-80px)] overflow-y-auto"
              >
                {/* Institution Quick Info in Mobile Drawer */}
                <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-white p-1 border border-slate-200 shadow-xs flex items-center justify-center shrink-0">
                    <img
                      src={ACADEMY_INFO.logoPath}
                      alt="Logo"
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display font-black text-sm text-slate-900 dark:text-white truncate">
                      {ACADEMY_INFO.name}
                    </h4>
                    <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold truncate">
                      15 Years of Excellence · Chitradurga
                    </p>
                  </div>
                </div>

                {/* Links List */}
                <div className="space-y-1">
                  {NAV_LINKS.map((item) => {
                    const isActive = currentPage === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleLinkClick(item.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-red-500/10 to-amber-500/10 text-[#D41922] dark:text-amber-400 border border-red-200 dark:border-red-900/50'
                            : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {item.id === 'admission' && (
                            <GraduationCap className="w-4 h-4 text-[#D41922] dark:text-amber-400" />
                          )}
                          <span>{item.label}</span>
                        </div>

                        {item.badge && (
                          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#D41922] text-white">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Mobile User Profile or Sign In Bar */}
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
                  {user ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-[#D41922] text-white flex items-center justify-center font-bold text-xs shrink-0">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight truncate">{user.name}</p>
                          <p className="text-[10px] text-slate-500 font-mono truncate">{user.phone}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          logout();
                        }}
                        className="px-2.5 py-1 rounded-lg text-xs font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 shrink-0"
                      >
                        Sign Out
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        openAuthModal('login');
                      }}
                      className="w-full py-2.5 px-3 rounded-lg bg-slate-200/80 dark:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-300/80 transition-colors"
                    >
                      <User className="w-4 h-4 text-amber-500" />
                      <span>Student / Parent Sign In or Register</span>
                    </button>
                  )}
                </div>

                {/* Direct Actions in Mobile Drawer */}
                <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('contact')}
                    className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] shadow-sm active:scale-[0.99] transition-transform"
                  >
                    <span>Enquire / Contact Us</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <a
                      href={ACADEMY_INFO.phoneHref}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs border border-slate-200 dark:border-slate-700 hover:bg-slate-200/80 transition-colors truncate"
                    >
                      <Phone className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="truncate">Call Helpline</span>
                    </a>

                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold text-xs border border-emerald-200 dark:border-emerald-800/60 hover:bg-emerald-100/80 transition-colors truncate"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span className="truncate">WhatsApp</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
