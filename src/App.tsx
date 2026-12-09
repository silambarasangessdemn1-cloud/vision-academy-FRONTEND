import {useCallback, useEffect, useState} from 'react';
import {AnimatePresence, MotionConfig, motion} from 'motion/react';
import {AdmissionBannerSection} from './components/AdmissionBannerSection';
import {AuthModal} from './components/AuthModal';
import {Footer} from './components/Footer';
import {LogoIntro3D} from './components/LogoIntro3D';
import {Navbar} from './components/Navbar';
import {WhatsAppFloat} from './components/WhatsAppFloat';
import {AuthProvider, useAuth} from './context/AuthContext';
import {AdminAuthProvider} from './admin/context/AdminAuthContext';
import {AdminRouter} from './admin/AdminRouter';
import {PAGE_SEO} from './data/academyData';
import {AboutPage} from './pages/AboutPage';
import {AchieversPage} from './pages/AchieversPage';
import {AdmissionPage} from './pages/AdmissionPage';
import {ContactPage} from './pages/ContactPage';
import {CoursesPage} from './pages/CoursesPage';
import {GalleryPage} from './pages/GalleryPage';
import {HomePage} from './pages/HomePage';
import {ProgramsPage} from './pages/ProgramsPage';
import {EnquiryPrefill, PageId, ThemeMode} from './types';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'courses',
  'programs',
  'achievers',
  'gallery',
  'admission',
  'contact',
];

const THEME_STORAGE_KEY = 'vision_academy_theme';

/**
 * Production-grade URL parser:
 * 1. Resolves clean HTML5 paths (/courses, /admin/admission, etc.)
 * 2. Seamlessly normalizes legacy hashes (e.g. /admin#admin/admission -> /admin/admission)
 */
function parseRoute(): {isAdmin: boolean; adminPath: string; publicPage: PageId} {
  if (typeof window === 'undefined') {
    return {isAdmin: false, adminPath: '/admin/login', publicPage: 'home'};
  }

  let pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash.replace(/^#/, '').trim();

  // Handle and normalize overlapping /admin#admin/... or #courses legacy URLs
  if (hash) {
    let normalized = '';

    if (hash.startsWith('admin') || hash.startsWith('/admin')) {
      normalized = hash.startsWith('/') ? hash : `/${hash}`;
    } else if (VALID_PAGES.includes(hash as PageId)) {
      normalized = hash === 'home' ? '/' : `/${hash}`;
    }

    if (normalized) {
      window.history.replaceState(null, '', normalized);
      pathname = normalized.replace(/\/+$/, '') || '/';
    }
  }

  // Admin routes check
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    const adminPath = pathname === '/admin' ? '/admin/dashboard' : pathname;
    return {isAdmin: true, adminPath, publicPage: 'home'};
  }

  // Public website page routes (/about, /courses, etc.)
  const publicSegment = pathname.replace(/^\//, '').split('/')[0] as PageId;
  const page = VALID_PAGES.includes(publicSegment) ? publicSegment : 'home';

  return {isAdmin: false, adminPath: '/admin/dashboard', publicPage: page};
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage read errors
  }
  return 'light';
}

export default function App() {
  return (
    <AuthProvider>
      <MotionConfig reducedMotion="user">
        <AppContent />
      </MotionConfig>
    </AuthProvider>
  );
}

function AppContent() {
  const {user, token, openAuthModal} = useAuth();
  const initialRoute = parseRoute();
  const [isAdminMode, setIsAdminMode] = useState<boolean>(initialRoute.isAdmin);
  const [adminPath, setAdminPath] = useState<string>(initialRoute.adminPath);
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.publicPage);

  const [prefill, setPrefill] = useState<EnquiryPrefill>({});
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [showIntro, setShowIntro] = useState(() => {
    if (initialRoute.isAdmin || initialRoute.publicPage !== 'home') return false;
    if (typeof window === 'undefined') return false;
    try {
      return !window.sessionStorage.getItem('vision_intro_seen');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  // Production-grade clean public navigation
  const navigate = useCallback((page: PageId, nextPrefill?: EnquiryPrefill) => {
    setIsAdminMode(false);
    setCurrentPage(page);
    if (nextPrefill) {
      setPrefill(nextPrefill);
    } else if (
      page !== 'contact' &&
      page !== 'courses' &&
      page !== 'programs' &&
      page !== 'admission'
    ) {
      setPrefill({});
    }

    if (page === 'admission' && (!user || !token)) {
      openAuthModal('login');
    }

    if (typeof window !== 'undefined') {
      const cleanPath = page === 'home' ? '/' : `/${page}`;
      if (window.location.pathname !== cleanPath || window.location.hash) {
        window.history.pushState(null, '', cleanPath);
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, [user, token, openAuthModal]);

  // Production-grade clean admin navigation
  const navigateAdmin = useCallback((path: string) => {
    setIsAdminMode(true);
    setAdminPath(path);
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== path || window.location.hash) {
        window.history.pushState(null, '', path);
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  // Handle browser back and forward buttons
  useEffect(() => {
    const handleLocationChange = () => {
      const route = parseRoute();
      setIsAdminMode(route.isAdmin);
      if (route.isAdmin) {
        setAdminPath(route.adminPath);
      } else {
        setCurrentPage(route.publicPage);
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  useEffect(() => {
    if (isAdminMode) {
      document.title = 'Vision Academy Admin Panel – Chitradurga';
      return;
    }

    const seo = PAGE_SEO[currentPage];
    if (seo) {
      document.title = seo.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', seo.description);
    }
  }, [currentPage, isAdminMode]);

  return (
    <>
      {/* Render Admin Panel when on /admin/* */}
      {isAdminMode ? (
        <AdminAuthProvider>
          <AdminRouter
            currentPath={adminPath}
            onNavigateAdmin={navigateAdmin}
            onNavigatePublic={() => navigate('home')}
            theme={theme}
            onToggleTheme={toggleTheme}
          />
        </AdminAuthProvider>
      ) : (
        /* Render Public Website */
        <div className="min-h-screen flex flex-col bg-white dark:bg-[#090D16] text-[#141B29] dark:text-slate-100 transition-colors duration-200">
          {showIntro && <LogoIntro3D onComplete={() => setShowIntro(false)} />}

          <Navbar
            currentPage={currentPage}
            theme={theme}
            onToggleTheme={toggleTheme}
            onNavigate={navigate}
          />

          <main className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                exit={{opacity: 0}}
                transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
              >
                {currentPage === 'home' && <HomePage onNavigate={navigate} />}
                {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
                {currentPage === 'courses' && (
                  <CoursesPage initialCourse={prefill.course} onNavigate={navigate} />
                )}
                {currentPage === 'programs' && (
                  <ProgramsPage
                    initialCourse={prefill.course}
                    initialProgram={prefill.program}
                    onNavigate={navigate}
                  />
                )}
                {currentPage === 'achievers' && <AchieversPage onNavigate={navigate} />}
                {currentPage === 'gallery' && <GalleryPage />}
                {currentPage === 'admission' && (
                  <AdmissionPage
                    initialCourse={prefill.course}
                    initialProgram={prefill.program}
                  />
                )}
                {currentPage === 'contact' && (
                  <ContactPage
                    initialCourse={prefill.course}
                    initialProgram={prefill.program}
                  />
                )}

                {/* {currentPage !== 'admission' && (
                  <AdmissionBannerSection onNavigate={navigate} />
                )} */}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer onNavigate={navigate} onNavigateAdmin={navigateAdmin} />
          <WhatsAppFloat />
          <AuthModal />
        </div>
      )}
    </>
  );
}
