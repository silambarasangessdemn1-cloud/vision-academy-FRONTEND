import {useEffect, useState} from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock,
  Database,
  ExternalLink,
  GraduationCap,
  Image as ImageIcon,
  Plus,
  RefreshCw,
  School,
  Sparkles,
  Users,
} from 'lucide-react';
import {useAdminAuth} from '../context/AdminAuthContext';

interface StatsData {
  courses: number;
  programs: number;
  gallery: number;
  admissions: number;
  users: number;
  registrations?: number;
}

interface ActivityItem {
  id: string;
  type: string;
  title: string;
  time: string;
  status: string;
}

interface AdminDashboardPageProps {
  onNavigateAdmin: (path: string) => void;
}

export function AdminDashboardPage({onNavigateAdmin}: AdminDashboardPageProps) {
  const {adminToken} = useAdminAuth();
  const [stats, setStats] = useState<StatsData>({
    courses: 3,
    programs: 2,
    gallery: 6,
    admissions: 1,
    users: 0,
    registrations: 0,
  });
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/stats', {
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        if (data.stats) setStats(data.stats);
        if (data.recentActivities) setActivities(data.recentActivities);
      }
    } catch (err) {
      console.warn('[Dashboard] Could not load dynamic stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [adminToken]);

  const statCards = [
    {
      title: 'Course Registrations',
      value: stats.registrations ?? 0,
      subtitle: 'Student Applications',
      icon: ClipboardList,
      color: 'from-emerald-500 to-teal-600',
      path: '/admin/registrations',
    },
    {
      title: 'Total Courses',
      value: stats.courses,
      subtitle: 'NEET · JEE · KCET',
      icon: BookOpen,
      color: 'from-sky-500 to-blue-600',
      path: '/admin/courses',
    },
    {
      title: 'Academic Programs',
      value: stats.programs,
      subtitle: 'Long-Term & Crash Courses',
      icon: GraduationCap,
      color: 'from-amber-500 to-orange-600',
      path: '/admin/programs',
    },
    {
      title: 'Gallery Images',
      value: stats.gallery,
      subtitle: 'Cloudinary Cloud Storage',
      icon: ImageIcon,
      color: 'from-purple-500 to-indigo-600',
      path: '/admin/gallery',
    },
    {
      title: 'Admission Notices',
      value: stats.admissions,
      subtitle: 'Academic Year 2026-27',
      icon: School,
      color: 'from-red-500 to-rose-600',
      path: '/admin/admission',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-[#1E1B4B] to-[#1E112A] text-white p-6 sm:p-8 shadow-xl border border-slate-800">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/10 text-amber-300 backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic Control Center</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight text-white">
            Welcome to Vision Academy Admin
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Manage courses, academic programs, Cloudinary gallery media, and admission announcements with full live MongoDB persistence.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigateAdmin('/admin/registrations')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 shadow-sm"
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>View Course Register List</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateAdmin('/admin/courses/add')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-slate-200 bg-white/10 hover:bg-white/20 border border-white/10"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Course</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateAdmin('/admin/gallery')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-slate-200 bg-white/10 hover:bg-white/20 border border-white/10"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Upload Gallery Images</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5 Primary Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-5">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.title}
              type="button"
              onClick={() => onNavigateAdmin(card.path)}
              className="group text-left p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition-all relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${card.color} text-white flex items-center justify-center shadow-md`}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="p-1 rounded-lg text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </div>

              <div className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
                {loading ? '...' : card.value}
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mt-1 truncate">
                {card.title}
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                {card.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Shortcuts & Quick Actions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Quick Management Shortcuts */}
        <div className="lg:col-span-1 rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 p-6 shadow-xs">
          <h3 className="font-display font-black text-base text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <span>Quick Shortcuts</span>
          </h3>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => onNavigateAdmin('/admin/courses/add')}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-100 dark:bg-sky-950/70 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
                  +
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Add New Course</p>
                  <p className="text-[11px] text-slate-500">Create new NEET/JEE/KCET course</p>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigateAdmin('/admin/programs/add')}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                  +
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Add Program Track</p>
                  <p className="text-[11px] text-slate-500">Configure Long-Term / Crash curriculum</p>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigateAdmin('/admin/gallery')}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-950/70 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                  +
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Upload Gallery Media</p>
                  <p className="text-[11px] text-slate-500">Upload to Cloudinary image store</p>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigateAdmin('/admin/admission')}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
                  +
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Manage Admissions</p>
                  <p className="text-[11px] text-slate-500">Update 2026-27 admission criteria</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Activity Log */}
        <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-black text-base text-slate-900 dark:text-white">
              Recent System Activity
            </h3>
            <button
              type="button"
              onClick={fetchStats}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {activities.length > 0 ? (
              activities.map((act) => (
                <div key={act.id} className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                        {act.title}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {new Date(act.time).toLocaleString('en-IN', {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {act.status}
                  </span>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-xs text-slate-500">
                All records synchronized with database.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
