import {useEffect, useState} from 'react';
import {AlertCircle, ArrowLeft, Check, Image as ImageIcon, Save, UploadCloud} from 'lucide-react';
import {useAdminAuth} from '../context/AdminAuthContext';

interface AdminProgramFormPageProps {
  programId?: string;
  onNavigateBack: () => void;
}

export function AdminProgramFormPage({programId, onNavigateBack}: AdminProgramFormPageProps) {
  const {adminToken} = useAdminAuth();
  const isEditing = Boolean(programId);

  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [summary, setSummary] = useState('');
  const [pointsStr, setPointsStr] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isEditing && programId) {
      async function loadProgram() {
        try {
          const res = await fetch(`/api/programs/${programId}`);
          if (res.ok) {
            const data = await res.json();
            const p = data.data;
            if (p) {
              setCode(p.code || '');
              setTitle(p.title || '');
              setSubtitle(p.subtitle || '');
              setSummary(p.summary || '');
              setPointsStr(Array.isArray(p.points) ? p.points.join('\n') : '');
              setIsPublished(p.isPublished !== false);
              setPreviewUrl(p.imageUrl || '');
            }
          }
        } catch (err) {
          setError('Failed to load program data.');
        } finally {
          setFetching(false);
        }
      }
      loadProgram();
    }
  }, [programId, isEditing]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('code', code.trim());
      formData.append('title', title.trim());
      formData.append('subtitle', subtitle.trim());
      formData.append('summary', summary.trim());
      formData.append(
        'points',
        JSON.stringify(
          pointsStr
            .split('\n')
            .map((pt) => pt.trim())
            .filter(Boolean)
        )
      );
      formData.append('isPublished', String(isPublished));

      if (selectedFile) {
        formData.append('image', selectedFile);
      } else if (previewUrl) {
        formData.append('imageUrl', previewUrl);
      }

      const url = isEditing ? `/api/admin/programs/${programId}` : '/api/admin/programs';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Error saving program.');
      }

      setSuccess(true);
      setTimeout(() => {
        onNavigateBack();
      }, 1000);
    } catch (err: any) {
      setError(err.message || 'Failed to save program.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="py-20 text-center text-sm text-slate-500">Loading program details...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onNavigateBack}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Programs</span>
        </button>

        <h2 className="font-display font-black text-xl text-slate-900 dark:text-white">
          {isEditing ? `Edit Program (${code})` : 'Create Academic Program'}
        </h2>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 text-xs text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 text-xs text-emerald-700 flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Program saved! Redirecting...</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Program Code *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Long-Term or Crash Course"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Program Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Long-Term Program"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
            Subtitle *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Comprehensive Foundation & Extended Preparation"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
            Summary / Overview *
          </label>
          <textarea
            required
            rows={3}
            placeholder="Explain program goals, timeline, and ideal candidate profile..."
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
            Curriculum Points / Features (one per line)
          </label>
          <textarea
            rows={4}
            placeholder="Extended preparation schedule&#10;Systematic subject-wise learning&#10;Concept development from fundamentals&#10;Continuous revision cycles"
            value={pointsStr}
            onChange={(e) => setPointsStr(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
          />
        </div>

        {/* Cloudinary Image Upload */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <label className="block text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
            Program Image (Cloudinary folder: website/programs)
          </label>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-full sm:w-44 h-28 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 overflow-hidden bg-slate-50 dark:bg-slate-800 flex items-center justify-center shrink-0">
              {previewUrl ? (
                <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <ImageIcon className="w-6 h-6 text-slate-400" />
              )}
            </div>

            <div className="space-y-2">
              <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 border border-slate-200 dark:border-slate-700">
                <UploadCloud className="w-4 h-4 text-amber-500" />
                <span>Upload Program Image</span>
                <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              </label>
              <p className="text-[11px] text-slate-500">Stored securely in Cloudinary.</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <input
            type="checkbox"
            id="progPublished"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="w-4 h-4 text-[#D41922] rounded"
          />
          <label htmlFor="progPublished" className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
            Publish this program on public website
          </label>
        </div>

        <div className="pt-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={onNavigateBack}
            className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-600"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 shadow-sm"
          >
            <Save className="w-4 h-4" />
            <span>{loading ? 'Saving...' : isEditing ? 'Update Program' : 'Create Program'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
