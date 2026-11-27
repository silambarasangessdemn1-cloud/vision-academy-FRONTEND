import {useEffect, useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Edit2,
  Eye,
  EyeOff,
  GraduationCap,
  Plus,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';
import {useAdminAuth} from '../context/AdminAuthContext';

interface AdminProgramsPageProps {
  onNavigateAdmin: (path: string) => void;
}

export function AdminProgramsPage({onNavigateAdmin}: AdminProgramsPageProps) {
  const {adminToken} = useAdminAuth();
  const [programs, setPrograms] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{type: 'success' | 'error'; text: string} | null>(null);

  const fetchPrograms = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/programs?all=true');
      if (res.ok) {
        const data = await res.json();
        if (data.data) setPrograms(data.data);
      }
    } catch (err) {
      console.warn('[Programs] Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrograms();
  }, []);

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete program "${title}"? Associated Cloudinary images will also be removed.`)) {
      return;
    }

    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/programs/${id}`, {
        method: 'DELETE',
        headers: {Authorization: `Bearer ${adminToken}`},
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setMessage({type: 'success', text: `Program "${title}" deleted.`});
        setPrograms((prev) => prev.filter((p) => p._id !== id));
      } else {
        setMessage({type: 'error', text: data.message || 'Failed to delete program.'});
      }
    } catch (err: any) {
      setMessage({type: 'error', text: err.message || 'Error deleting program.'});
    } finally {
      setDeletingId(null);
    }
  };

  const handleTogglePublish = async (prog: any) => {
    try {
      const res = await fetch(`/api/admin/programs/${prog._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({isPublished: !prog.isPublished}),
      });

      if (res.ok) {
        setPrograms((prev) =>
          prev.map((p) => (p._id === prog._id ? {...p, isPublished: !p.isPublished} : p))
        );
      }
    } catch (err) {
      console.warn('[Programs] Toggle publish error:', err);
    }
  };

  const filtered = programs.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      (p.subtitle && p.subtitle.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display font-black text-2xl text-slate-900 dark:text-white">
            Academic Programs Management
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Manage Long-Term foundation tracks and intensive Crash Course coaching curricula.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigateAdmin('/admin/programs/add')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Program</span>
        </button>
      </div>

      {message && (
        <div
          className={`p-3 rounded-xl flex items-center justify-between text-xs font-semibold ${
            message.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200'
              : 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 border border-red-200'
          }`}
        >
          <span>{message.text}</span>
          <button type="button" onClick={() => setMessage(null)}>✕</button>
        </div>
      )}

      {/* Search Bar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search programs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1220] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D41922]"
          />
        </div>

        <button
          type="button"
          onClick={fetchPrograms}
          className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1220] text-slate-600 dark:text-slate-300 hover:bg-slate-100"
          title="Refresh"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Programs List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((prog) => (
          <div
            key={prog._id}
            className="rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 shadow-xs p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                  {prog.code}
                </span>

                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider ${
                    prog.isPublished ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
                  }`}
                >
                  {prog.isPublished ? 'Published' : 'Draft'}
                </span>
              </div>

              <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">
                {prog.title}
              </h3>
              <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold mt-0.5">
                {prog.subtitle}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                {prog.summary}
              </p>

              {/* Key Highlights list */}
              {Array.isArray(prog.points) && prog.points.length > 0 && (
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Curriculum Pillars:
                  </span>
                  <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1 pl-4 list-disc">
                    {prog.points.slice(0, 4).map((pt: string, idx: number) => (
                      <li key={idx} className="line-clamp-1">{pt}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleTogglePublish(prog)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {prog.isPublished ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5 text-amber-500" />
                    <span>Unpublish</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Publish</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigateAdmin(`/admin/programs/edit/${prog._id}`)}
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#D41922]"
                  title="Edit Program"
                >
                  <Edit2 className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(prog._id, prog.title)}
                  disabled={deletingId === prog._id}
                  className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Delete Program"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
