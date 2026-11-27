import {useEffect, useState} from 'react';
import {AlertCircle, ArrowLeft, Check, Image as ImageIcon, Save, UploadCloud} from 'lucide-react';
import {useAdminAuth} from '../context/AdminAuthContext';

interface AdminCourseFormPageProps {
  courseId?: string;
  onNavigateBack: () => void;
}

export function AdminCourseFormPage({courseId, onNavigateBack}: AdminCourseFormPageProps) {
  const {adminToken} = useAdminAuth();
  const isEditing = Boolean(courseId);

  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [subjectsStr, setSubjectsStr] = useState('');
  const [highlightsStr, setHighlightsStr] = useState('');
  const [feeLongTerm, setFeeLongTerm] = useState<number>(45000);
  const [feeCrash, setFeeCrash] = useState<number>(15000);
  const [registrationFee, setRegistrationFee] = useState<number>(2000);
  const [feeIncludesStr, setFeeIncludesStr] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isEditing && courseId) {
      async function loadCourse() {
        try {
          const res = await fetch(`/api/courses/${courseId}`);
          if (res.ok) {
            const data = await res.json();
            const c = data.data;
            if (c) {
              setCode(c.code || '');
              setTitle(c.title || '');
              setSubtitle(c.subtitle || '');
              setDescription(c.description || '');
              setSubjectsStr(Array.isArray(c.subjects) ? c.subjects.join(', ') : '');
              setHighlightsStr(Array.isArray(c.highlights) ? c.highlights.join('\n') : '');
              setFeeLongTerm(c.feeLongTerm || 0);
              setFeeCrash(c.feeCrash || 0);
              setRegistrationFee(c.registrationFee || 2000);
              setFeeIncludesStr(Array.isArray(c.feeIncludes) ? c.feeIncludes.join('\n') : '');
              setIsPublished(c.isPublished !== false);
              setPreviewUrl(c.imageUrl || '');
            }
          }
        } catch (err: any) {
          setError('Failed to fetch existing course information.');
        } finally {
          setFetching(false);
        }
      }
      loadCourse();
    }
  }, [courseId, isEditing]);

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
      formData.append('code', code.toUpperCase().trim());
      formData.append('title', title.trim());
      formData.append('subtitle', subtitle.trim());
      formData.append('description', description.trim());
      formData.append(
        'subjects',
        JSON.stringify(
          subjectsStr
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        )
      );
      formData.append(
        'highlights',
        JSON.stringify(
          highlightsStr
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean)
        )
      );
      formData.append('feeLongTerm', String(feeLongTerm));
      formData.append('feeCrash', String(feeCrash));
      formData.append('registrationFee', String(registrationFee));
      formData.append(
        'feeIncludes',
        JSON.stringify(
          feeIncludesStr
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean)
        )
      );
      formData.append('isPublished', String(isPublished));

      if (selectedFile) {
        formData.append('image', selectedFile);
      } else if (previewUrl) {
        formData.append('imageUrl', previewUrl);
      }

      const url = isEditing ? `/api/admin/courses/${courseId}` : '/api/admin/courses';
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
        throw new Error(data.message || 'Error saving course.');
      }

      setSuccess(true);
      setTimeout(() => {
        onNavigateBack();
      }, 1000);
    } catch (err: any) {
      setError(err.message || 'Failed to save course.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="py-20 text-center text-sm text-slate-500">
        Loading course information...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top action header */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onNavigateBack}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Courses</span>
        </button>

        <h2 className="font-display font-black text-xl text-slate-900 dark:text-white">
          {isEditing ? `Edit Course (${code})` : 'Create New Course'}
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
          <span>Course saved successfully! Redirecting...</span>
        </div>
      )}

      {/* Course Form */}
      <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs">
        
        {/* Basic Identifiers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Course Code *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. NEET, JEE, KCET"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Course Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. NEET Medical Entrance Coaching"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
            Subtitle / Program Focus *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Medical Entrance Examination Preparation"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
            Detailed Description *
          </label>
          <textarea
            required
            rows={3}
            placeholder="Explain course pedagogy, syllabus coverage, and learning approach..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
          />
        </div>

        {/* Subjects & Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Subjects (comma separated)
            </label>
            <input
              type="text"
              placeholder="Physics, Chemistry, Biology"
              value={subjectsStr}
              onChange={(e) => setSubjectsStr(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Key Highlights (one per line)
            </label>
            <textarea
              rows={3}
              placeholder="Chapter-wise NCERT drills&#10;Weekly mock examinations&#10;Individual doubt mentoring"
              value={highlightsStr}
              onChange={(e) => setHighlightsStr(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
            />
          </div>
        </div>

        {/* Course Fee Structure */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <h4 className="text-xs font-black uppercase tracking-wider text-[#D41922] dark:text-amber-400 mb-3">
            Fee Structure (INR)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Long-Term Course Fee (₹)
              </label>
              <input
                type="number"
                min="0"
                value={feeLongTerm}
                onChange={(e) => setFeeLongTerm(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Crash Course Fee (₹)
              </label>
              <input
                type="number"
                min="0"
                value={feeCrash}
                onChange={(e) => setFeeCrash(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Seat Registration Token (₹)
              </label>
              <input
                type="number"
                min="0"
                value={registrationFee}
                onChange={(e) => setRegistrationFee(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Cloudinary Image Upload Section */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <label className="block text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
            Course Banner / Feature Image (Cloudinary Storage)
          </label>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-full sm:w-48 h-32 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 overflow-hidden bg-slate-50 dark:bg-slate-800 flex items-center justify-center shrink-0">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-3 text-slate-400 text-xs">
                  <ImageIcon className="w-6 h-6 mx-auto mb-1" />
                  <span>No image selected</span>
                </div>
              )}
            </div>

            <div className="flex-1 w-full space-y-2">
              <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 transition-colors border border-slate-200 dark:border-slate-700">
                <UploadCloud className="w-4 h-4 text-[#D41922]" />
                <span>Choose Image from Device</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              <p className="text-[11px] text-slate-500">
                Supports JPEG, PNG, WEBP up to 10MB. Stored automatically in Cloudinary folder <code className="text-amber-500">website/courses</code>.
              </p>
            </div>
          </div>
        </div>

        {/* Publication Status */}
        <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <input
            type="checkbox"
            id="publishedToggle"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="w-4 h-4 text-[#D41922] rounded focus:ring-0 cursor-pointer"
          />
          <label htmlFor="publishedToggle" className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 cursor-pointer">
            Publish this course immediately on public website
          </label>
        </div>

        {/* Submit Button */}
        <div className="pt-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={onNavigateBack}
            className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 shadow-sm disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{loading ? 'Saving...' : isEditing ? 'Update Course' : 'Create Course'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
