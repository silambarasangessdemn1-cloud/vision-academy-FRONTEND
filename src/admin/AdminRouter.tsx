import {useAdminAuth} from './context/AdminAuthContext';
import {AdminLayout} from './layout/AdminLayout';
import {AdminLoginPage} from './pages/AdminLoginPage';
import {AdminDashboardPage} from './pages/AdminDashboardPage';
import {AdminCoursesPage} from './pages/AdminCoursesPage';
import {AdminCourseFormPage} from './pages/AdminCourseFormPage';
import {AdminProgramsPage} from './pages/AdminProgramsPage';
import {AdminProgramFormPage} from './pages/AdminProgramFormPage';
import {AdminGalleryPage} from './pages/AdminGalleryPage';
import {AdminAdmissionPage} from './pages/AdminAdmissionPage';
import {AdminRegistrationsPage} from './pages/AdminRegistrationsPage';
import {ThemeMode} from '../types';

interface AdminRouterProps {
  currentPath: string;
  onNavigateAdmin: (path: string) => void;
  onNavigatePublic: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function AdminRouter({
  currentPath,
  onNavigateAdmin,
  onNavigatePublic,
  theme,
  onToggleTheme,
}: AdminRouterProps) {
  const {isAuthenticated, isLoading} = useAdminAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span>Verifying administrator privileges...</span>
        </div>
      </div>
    );
  }

  // Handle Login Page
  if (currentPath === '/admin/login') {
    if (isAuthenticated) {
      // Auto-redirect to dashboard if already logged in
      onNavigateAdmin('/admin/dashboard');
      return null;
    }
    return (
      <AdminLoginPage
        onSuccessLogin={() => onNavigateAdmin('/admin/dashboard')}
        onNavigatePublic={onNavigatePublic}
      />
    );
  }

  // Protected Gate: If not authenticated, force redirect to /admin/login
  if (!isAuthenticated) {
    return (
      <AdminLoginPage
        onSuccessLogin={() => onNavigateAdmin('/admin/dashboard')}
        onNavigatePublic={onNavigatePublic}
      />
    );
  }

  // Render Admin View inside AdminLayout
  let content = null;

  if (currentPath === '/admin/dashboard' || currentPath === '/admin') {
    content = <AdminDashboardPage onNavigateAdmin={onNavigateAdmin} />;
  } else if (currentPath === '/admin/courses') {
    content = <AdminCoursesPage onNavigateAdmin={onNavigateAdmin} />;
  } else if (currentPath === '/admin/courses/add') {
    content = <AdminCourseFormPage onNavigateBack={() => onNavigateAdmin('/admin/courses')} />;
  } else if (currentPath.startsWith('/admin/courses/edit/')) {
    const courseId = currentPath.replace('/admin/courses/edit/', '');
    content = (
      <AdminCourseFormPage
        courseId={courseId}
        onNavigateBack={() => onNavigateAdmin('/admin/courses')}
      />
    );
  } else if (currentPath === '/admin/programs') {
    content = <AdminProgramsPage onNavigateAdmin={onNavigateAdmin} />;
  } else if (currentPath === '/admin/programs/add') {
    content = <AdminProgramFormPage onNavigateBack={() => onNavigateAdmin('/admin/programs')} />;
  } else if (currentPath.startsWith('/admin/programs/edit/')) {
    const programId = currentPath.replace('/admin/programs/edit/', '');
    content = (
      <AdminProgramFormPage
        programId={programId}
        onNavigateBack={() => onNavigateAdmin('/admin/programs')}
      />
    );
  } else if (currentPath === '/admin/gallery') {
    content = <AdminGalleryPage />;
  } else if (currentPath === '/admin/admission') {
    content = <AdminAdmissionPage />;
  } else if (currentPath === '/admin/registrations') {
    content = <AdminRegistrationsPage />;
  } else {
    // Default fallback to dashboard
    content = <AdminDashboardPage onNavigateAdmin={onNavigateAdmin} />;
  }

  return (
    <AdminLayout
      currentAdminPath={currentPath}
      onNavigateAdmin={onNavigateAdmin}
      onNavigatePublic={onNavigatePublic}
      theme={theme}
      onToggleTheme={onToggleTheme}
    >
      {content}
    </AdminLayout>
  );
}
