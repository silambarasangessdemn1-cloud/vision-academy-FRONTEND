import {useState, type ReactNode} from 'react';
import {
  BookOpen,
  ClipboardList,
  ExternalLink,
  GraduationCap,
  Image,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  School,
  Sun,
  X,
} from 'lucide-react';
import {useAdminAuth} from '../context/AdminAuthContext';
import {ThemeMode} from '../../types';

interface AdminLayoutProps {
  currentAdminPath: string;
  onNavigateAdmin: (path: string) => void;
  onNavigatePublic: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  children: ReactNode;
}

interface NavGroup {
  title: string;
  items: {
    id: string;
    label: string;
    icon: typeof LayoutDashboard;
  }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    title: 'Overview',
    items: [
      {
        id: '/admin/dashboard',
        label: 'Dashboard',
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: 'Academics & Admissions',
    items: [
      {
        id: '/admin/registrations',
        label: 'Course Registrations',
        icon: ClipboardList,
      },
      {
        id: '/admin/courses',
        label: 'Courses',
        icon: BookOpen,
      },
      {
        id: '/admin/programs',
        label: 'Programs',
        icon: GraduationCap,
      },
      {
        id: '/admin/admission',
        label: 'Admission Notices',
        icon: School,
      },
    ],
  },
  {
    title: 'Media',
    items: [
      {
        id: '/admin/gallery',
        label: 'Gallery',
        icon: Image,
      },
    ],
  },
];

export function AdminLayout({
  currentAdminPath,
  onNavigateAdmin,
  onNavigatePublic,
  theme,
  onToggleTheme,
  children,
}: AdminLayoutProps) {
  const {admin, logout} = useAdminAuth();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const adminName = admin?.username || 'Super Admin';
  const adminInitials = adminName
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleNav = (path: string) => {
    setMobileSidebarOpen(false);
    onNavigateAdmin(path);
  };

  const handleLogout = () => {
    logout();
    onNavigateAdmin('/admin/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070B13] text-slate-900 dark:text-slate-100 flex flex-col lg:flex-row transition-colors duration-200">
      {/* Mobile Header Bar */}
      <div className="lg:hidden sticky top-0 z-40 bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            aria-label="Open Admin Menu"
          >
            <Menu className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-gradient-to-br from-[#B91C1C] to-[#D41922] text-white text-[10px] font-black flex items-center justify-center">
              VA
            </span>
            <span className="font-display font-bold text-sm tracking-tight text-slate-900 dark:text-white">
              Vision Admin
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2 rounded-lg text-slate-600 dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="p-2 rounded-lg text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-white dark:bg-[#0B1220] border-r border-slate-200/80 dark:border-slate-800/90 flex flex-col justify-between transition-all duration-200 ease-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 shrink-0 ${
          sidebarCollapsed ? 'lg:w-[76px]' : 'w-[264px]'
        } ${mobileSidebarOpen ? 'translate-x-0 w-[264px]' : '-translate-x-full'}`}
      >
        <div className="flex flex-col min-h-0 flex-1">
          {/* Brand Logo & Header */}
          <div
            className={`h-16 px-4 border-b border-slate-200/80 dark:border-slate-800/90 flex items-center ${
              sidebarCollapsed ? 'lg:justify-center' : 'justify-between'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#B91C1C] to-[#D41922] text-white flex items-center justify-center font-display font-black text-xs tracking-tight shadow-xs shrink-0">
                VA
              </div>
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-tight truncate">
                    Vision Academy
                  </h2>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                    Admin Console
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Close Menu"
            >
              <X className="w-4 h-4" />
            </button>

            {!sidebarCollapsed && (
              <button
                type="button"
                onClick={() => setSidebarCollapsed(true)}
                className="hidden lg:inline-flex p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Collapse sidebar"
                aria-label="Collapse sidebar"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Expand button when collapsed */}
          {sidebarCollapsed && (
            <div className="hidden lg:flex justify-center pt-3">
              <button
                type="button"
                onClick={() => setSidebarCollapsed(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Expand sidebar"
                aria-label="Expand sidebar"
              >
                <PanelLeftOpen className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Grouped Nav List */}
          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
            {NAV_GROUPS.map((group) => (
              <div key={group.title}>
                {!sidebarCollapsed && (
                  <p className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {group.title}
                  </p>
                )}
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      currentAdminPath === item.id ||
                      (item.id !== '/admin/dashboard' && currentAdminPath.startsWith(item.id));

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNav(item.id)}
                        title={sidebarCollapsed ? item.label : undefined}
                        className={`group relative w-full flex items-center gap-3 rounded-lg text-[13px] font-medium transition-all duration-150 ${
                          sidebarCollapsed ? 'lg:justify-center lg:px-0 lg:py-2.5 px-3 py-2.5' : 'px-3 py-2'
                        } ${
                          isActive
                            ? 'bg-red-50/90 dark:bg-red-950/35 text-[#B91C1C] dark:text-red-300 font-semibold'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                        }`}
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-[#D41922] dark:bg-red-400"
                          />
                        )}
                        <Icon
                          className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                            isActive
                              ? 'text-[#D41922] dark:text-red-400'
                              : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300'
                          }`}
                        />
                        {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-slate-200/80 dark:border-slate-800/90 space-y-2">
          {/* Return to Public Website */}
          <button
            type="button"
            onClick={onNavigatePublic}
            title={sidebarCollapsed ? 'View Public Website' : undefined}
            className={`w-full flex items-center gap-2.5 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white transition-colors ${
              sidebarCollapsed ? 'lg:justify-center lg:px-0 px-3' : 'px-3'
            }`}
          >
            <ExternalLink className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
            {!sidebarCollapsed && <span className="truncate">View Public Website</span>}
          </button>

          {/* Admin Identity Card */}
          <div
            className={`p-2 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 flex items-center ${
              sidebarCollapsed ? 'lg:justify-center' : 'justify-between gap-2'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative w-8 h-8 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-bold flex items-center justify-center shrink-0">
                {adminInitials || 'AD'}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900"
                />
              </div>
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white leading-tight truncate">
                    {adminName}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    Administrator
                  </p>
                </div>
              )}
            </div>

            {!sidebarCollapsed && (
              <button
                type="button"
                onClick={handleLogout}
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-white dark:hover:bg-slate-800 transition-colors shrink-0"
                title="Logout from Admin Panel"
                aria-label="Logout from Admin Panel"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Admin Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Desktop Top Header */}
        <header className="hidden lg:flex items-center justify-between px-8 py-4 bg-white/90 dark:bg-[#0B1220]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div>
            <h1 className="font-display font-black text-xl text-slate-900 dark:text-white capitalize">
              {currentAdminPath.replace('/admin/', '').replace('/', ' - ') || 'Dashboard'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Vision Academy Administrative System · Chitradurga
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-300 hover:bg-slate-200 transition-colors"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onNavigatePublic}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 transition-colors"
            >
              <span>Public Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Dynamic Admin Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
