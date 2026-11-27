import {useEffect, useState} from 'react';
import {
  AlertCircle,
  Calendar,
  Check,
  Edit2,
  Plus,
  RefreshCw,
  Save,
  School,
  Trash2,
} from 'lucide-react';
import {useAdminAuth} from '../context/AdminAuthContext';

export function AdminAdmissionPage() {
  const {adminToken} = useAdminAuth();
  const [admissions, setAdmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{type: 'success' | 'error'; text: string} | null>(null);

  // Form states for active or new announcement
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('Admissions Open for Academic Year 2026-27');
  const [academicYear, setAcademicYear] = useState('2026-27');
  const [badgeText, setBadgeText] = useState('Admissions Open 2026-27');
  const [description, setDescription] = useState(
    'Enroll in NEET, JEE, and KCET Long-Term & Crash Course programs at Vision Academy, Chitradurga.'
  );
  const [eligibilityStr, setEligibilityStr] = useState(
    'Class 10 completed or appearing for Foundation tracks\nClass 11 & 12 / PUC students appearing for competitive exams\nRepeater / Long-Term dropper batches for NEET & JEE'
  );
  const [datesStr, setDatesStr] = useState(
    'Long-Term Batch Commencement | June 15, 2026\nEarly Bird Seat Registration Deadline | May 31, 2026\nCrash Course Admissions | Open all year'
  );
  const [instructionsStr, setInstructionsStr] = useState(
    'Fill student and parent contact details accurately.\nChoose your desired course and program track.\nComplete registration fee or full fee online for immediate seat booking confirmation.'
  );
  const [contactPhone, setContactPhone] = useState('+91 87924 18789');
  const [isPublished, setIsPublished] = useState(true);

  const fetchAdmissions = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admission?all=true');
      if (res.ok) {
        const data = await res.json();
        if (data.data && data.data.length > 0) {
          setAdmissions(data.data);
          loadIntoForm(data.data[0]);
        }
      }
    } catch (err) {
      console.warn('[Admission] Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmissions();
  }, []);

  const loadIntoForm = (item: any) => {
    setEditingId(item._id);
    setTitle(item.title || '');
    setAcademicYear(item.academicYear || '2026-27');
    setBadgeText(item.badgeText || 'Admissions Open 2026-27');
    setDescription(item.description || '');
    setEligibilityStr(Array.isArray(item.eligibilityCriteria) ? item.eligibilityCriteria.join('\n') : '');
    setDatesStr(
      Array.isArray(item.importantDates)
        ? item.importantDates.map((d: any) => `${d.title} | ${d.date}`).join('\n')
        : ''
    );
    setInstructionsStr(Array.isArray(item.instructions) ? item.instructions.join('\n') : '');
    setContactPhone(item.contactPhone || '+91 87924 18789');
    setIsPublished(item.isPublished !== false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const parsedDates = datesStr
        .split('\n')
        .map((line) => {
          const parts = line.split('|');
          if (parts.length >= 2) {
            return {title: parts[0].trim(), date: parts[1].trim()};
          }
          return {title: line.trim(), date: 'TBA'};
        })
        .filter((d) => d.title);

      const payload = {
        title: title.trim(),
        academicYear: academicYear.trim(),
        badgeText: badgeText.trim(),
        description: description.trim(),
        eligibilityCriteria: eligibilityStr.split('\n').map((s) => s.trim()).filter(Boolean),
        importantDates: parsedDates,
        instructions: instructionsStr.split('\n').map((s) => s.trim()).filter(Boolean),
        contactPhone: contactPhone.trim(),
        isPublished,
      };

      const url = editingId ? `/api/admin/admission/${editingId}` : '/api/admin/admission';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Error saving admission information.');
      }

      setMessage({type: 'success', text: 'Admission announcement updated successfully!'});
      fetchAdmissions();
    } catch (err: any) {
      setMessage({type: 'error', text: err.message || 'Failed to save.'});
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-black text-2xl text-slate-900 dark:text-white">
            Admission & Batch Announcements
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Configure admission deadlines, eligibility criteria, and academic notices shown to applicants.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchAdmissions}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1220] text-slate-600 hover:bg-slate-100"
          title="Refresh"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {message && (
        <div
          className={`p-3 rounded-xl flex items-center justify-between text-xs font-semibold ${
            message.type === 'success'
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              : 'bg-red-50 text-red-700 border border-red-200'
          }`}
        >
          <span>{message.text}</span>
          <button type="button" onClick={() => setMessage(null)}>✕</button>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSave} className="space-y-6 bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Admission Notice Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Academic Year *
            </label>
            <input
              type="text"
              required
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
            Badge Text
          </label>
          <input
            type="text"
            value={badgeText}
            onChange={(e) => setBadgeText(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
            Admission Description *
          </label>
          <textarea
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Eligibility Criteria (one per line)
            </label>
            <textarea
              rows={4}
              value={eligibilityStr}
              onChange={(e) => setEligibilityStr(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Important Dates (Format: Event | Date)
            </label>
            <textarea
              rows={4}
              value={datesStr}
              onChange={(e) => setDatesStr(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
            Admission Instructions (one per line)
          </label>
          <textarea
            rows={3}
            value={instructionsStr}
            onChange={(e) => setInstructionsStr(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922]"
          />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <input
            type="checkbox"
            id="admPublished"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="w-4 h-4 text-[#D41922] rounded"
          />
          <label htmlFor="admPublished" className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
            Publish announcement on public admission banner & application page
          </label>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 shadow-sm"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Admission Details'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
