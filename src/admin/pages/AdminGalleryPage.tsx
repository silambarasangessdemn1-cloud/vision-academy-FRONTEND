import {useEffect, useState} from 'react';
import {
  AlertCircle,
  Check,
  FolderOpen,
  Image as ImageIcon,
  Plus,
  RefreshCw,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import {useAdminAuth} from '../context/AdminAuthContext';

export function AdminGalleryPage() {
  const {adminToken} = useAdminAuth();
  const [items, setItems] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Upload modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState('Classrooms');
  const [uploadCaption, setUploadCaption] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [modalMessage, setModalMessage] = useState<{type: 'success' | 'error'; text: string} | null>(null);

  const categories = [
    'All',
    'Classrooms',
    'Faculty & Mentoring',
    'Student Activities',
    'Academic Sessions',
    'Campus',
  ];

  const fetchGallery = async () => {
    setLoading(true);
    try {
      const url = selectedCategory === 'All' ? '/api/gallery?all=true' : `/api/gallery?all=true&category=${encodeURIComponent(selectedCategory)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data.data) setItems(data.data);
      }
    } catch (err) {
      console.warn('[Gallery] Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, [selectedCategory]);

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete image "${title}" from gallery and Cloudinary?`)) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/gallery/${id}`, {
        method: 'DELETE',
        headers: {Authorization: `Bearer ${adminToken}`},
      });

      if (res.ok) {
        setItems((prev) => prev.filter((i) => i._id !== id));
      }
    } catch (err) {
      console.warn('[Gallery] Delete error:', err);
    } finally {
      setDeletingId(null);
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalMessage(null);

    if (!selectedFiles || selectedFiles.length === 0) {
      setModalMessage({type: 'error', text: 'Please select at least one image file.'});
      return;
    }

    setUploadLoading(true);

    try {
      const formData = new FormData();
      formData.append('title', uploadTitle.trim() || 'Vision Academy Campus');
      formData.append('category', uploadCategory);
      formData.append('caption', uploadCaption.trim());
      formData.append('isPublished', 'true');

      for (let i = 0; i < selectedFiles.length; i++) {
        formData.append('images', selectedFiles[i]);
      }

      const res = await fetch('/api/admin/gallery', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Image upload failed.');
      }

      setModalMessage({type: 'success', text: 'Images uploaded to Cloudinary successfully!'});
      setTimeout(() => {
        setIsModalOpen(false);
        setUploadTitle('');
        setUploadCaption('');
        setSelectedFiles(null);
        setModalMessage(null);
        fetchGallery();
      }, 1000);
    } catch (err: any) {
      setModalMessage({type: 'error', text: err.message || 'Upload failed.'});
    } finally {
      setUploadLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display font-black text-2xl text-slate-900 dark:text-white">
            Gallery Management
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Upload and organize high-resolution campus and classroom photos via Cloudinary.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 shadow-sm"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Upload Images</span>
        </button>
      </div>

      {/* Category Pills & Refresh */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                  : 'bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={fetchGallery}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1220] text-slate-600 hover:bg-slate-100"
          title="Refresh"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Images Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <div
            key={item._id}
            className="group relative rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden flex flex-col justify-between"
          >
            <div className="relative aspect-4/3 bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              <div className="absolute top-2.5 left-2.5">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur-xs text-white">
                  {item.category}
                </span>
              </div>

              <div className="absolute top-2.5 right-2.5">
                <button
                  type="button"
                  onClick={() => handleDelete(item._id, item.title)}
                  disabled={deletingId === item._id}
                  className="p-1.5 rounded-lg bg-black/60 text-white hover:bg-red-600 transition-colors"
                  title="Delete Image"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="p-3.5">
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                {item.title}
              </h4>
              {item.caption && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                  {item.caption}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Multi-Image Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => !uploadLoading && setIsModalOpen(false)}
          />

          <div className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 z-10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-display font-black text-lg text-slate-900 dark:text-white">
                Upload Gallery Media to Cloudinary
              </h3>
              <button
                type="button"
                onClick={() => !uploadLoading && setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalMessage && (
              <div
                className={`p-3 rounded-xl text-xs font-semibold ${
                  modalMessage.type === 'success'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-red-50 text-red-700 border border-red-200'
                }`}
              >
                {modalMessage.text}
              </div>
            )}

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Image Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Physics Mechanics Session"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Category
                </label>
                <select
                  value={uploadCategory}
                  onChange={(e) => setUploadCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                >
                  <option value="Classrooms">Classrooms</option>
                  <option value="Faculty & Mentoring">Faculty & Mentoring</option>
                  <option value="Student Activities">Student Activities</option>
                  <option value="Academic Sessions">Academic Sessions</option>
                  <option value="Campus">Campus</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Caption / Description
                </label>
                <textarea
                  rows={2}
                  placeholder="Optional context about this photograph..."
                  value={uploadCaption}
                  onChange={(e) => setUploadCaption(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Select Image File(s)
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => setSelectedFiles(e.target.files)}
                  className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#D41922] file:text-white hover:file:brightness-110"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Select 1 or multiple photos. Images are streamed to Cloudinary folder <code className="text-amber-500">website/gallery</code>.
                </p>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploadLoading}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#B91C1C] to-[#D41922] hover:brightness-110 disabled:opacity-50"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>{uploadLoading ? 'Uploading to Cloudinary...' : 'Upload Now'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
