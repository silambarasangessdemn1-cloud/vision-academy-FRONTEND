import {useEffect, useMemo, useState} from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  Download,
  Eye,
  IndianRupee,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {useAdminAuth} from '../context/AdminAuthContext';
import {formatINR} from '../../data/academyData';

export interface CourseRegistrationRecord {
  _id: string;
  registrationCode: string;
  studentName: string;
  parentName: string;
  parentPhone: string;
  email: string;
  currentClass: string;
  course: string;
  program: string;
  paymentType: string;
  paymentStatus: 'Pending' | 'Paid' | 'Failed';
  applicationStatus: 'New' | 'Contacted' | 'Confirmed' | 'Cancelled';
  paymentGateway?: string;
  paymentMode?: string;
  paymentMethod?: string;
  orderId?: string;
  transactionId?: string;
  admissionId?: string;
  amountPaid: number;
  totalCourseFee: number;
  paidAt?: string;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

const APPLICATION_STATUSES: CourseRegistrationRecord['applicationStatus'][] = [
  'New',
  'Contacted',
  'Confirmed',
  'Cancelled',
];

function getApplicationBadgeClass(status: string): string {
  switch (status) {
    case 'Confirmed':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800';
    case 'Contacted':
      return 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800';
    case 'Cancelled':
      return 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/50 dark:text-red-300 dark:border-red-800';
    default:
      return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800';
  }
}

function getPaymentBadgeClass(status: string): string {
  switch (status) {
    case 'Paid':
      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300';
    case 'Failed':
      return 'bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300';
    default:
      return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
  }
}

export function AdminRegistrationsPage() {
  const {adminToken} = useAdminAuth();
  const [registrations, setRegistrations] = useState<CourseRegistrationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('ALL');
  const [paymentFilter, setPaymentFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selected, setSelected] = useState<CourseRegistrationRecord | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{type: 'success' | 'error'; text: string} | null>(null);

  const fetchRegistrations = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/registrations', {
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.data)) {
          setRegistrations(data.data);
        }
      } else {
        const errData = await res.json().catch(() => ({}));
        setMessage({
          type: 'error',
          text: errData.message || 'Failed to load course registrations.',
        });
      }
    } catch (err: any) {
      setMessage({
        type: 'error',
        text: err.message || 'Network error while fetching registrations.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, [adminToken]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return registrations.filter((item) => {
      if (courseFilter !== 'ALL' && item.course.toUpperCase() !== courseFilter) return false;
      if (paymentFilter !== 'ALL' && item.paymentStatus !== paymentFilter) return false;
      if (statusFilter !== 'ALL' && item.applicationStatus !== statusFilter) return false;
      if (!q) return true;
      return [
        item.registrationCode,
        item.studentName,
        item.parentName,
        item.parentPhone,
        item.email,
        item.course,
        item.program,
        item.orderId,
        item.admissionId,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [registrations, search, courseFilter, paymentFilter, statusFilter]);

  const summary = useMemo(() => {
    const total = registrations.length;
    const paidCount = registrations.filter((r) => r.paymentStatus === 'Paid').length;
    const pendingCount = registrations.filter((r) => r.paymentStatus === 'Pending').length;
    const totalCollected = registrations.reduce(
      (sum, r) => sum + (r.paymentStatus === 'Paid' ? Number(r.amountPaid) || 0 : 0),
      0
    );
    return {total, paidCount, pendingCount, totalCollected};
  }, [registrations]);

  const handleUpdateRecord = async (
    id: string,
    updates: Partial<Pick<CourseRegistrationRecord, 'applicationStatus' | 'paymentStatus' | 'notes'>>
  ) => {
    setSavingId(id);
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/registrations/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(updates),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to update registration.');
      }
      setRegistrations((prev) =>
        prev.map((item) => (item._id === id ? {...item, ...data.data} : item))
      );
      if (selected && selected._id === id) {
        setSelected((prev) => (prev ? {...prev, ...data.data} : null));
      }
      setMessage({type: 'success', text: 'Registration updated successfully.'});
    } catch (err: any) {
      setMessage({type: 'error', text: err.message || 'Error updating registration.'});
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (id: string, studentName: string) => {
    if (!window.confirm(`Delete registration for "${studentName}"? This action cannot be undone.`)) {
      return;
    }
    setDeletingId(id);
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/registrations/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to delete registration.');
      }
      setRegistrations((prev) => prev.filter((item) => item._id !== id));
      if (selected?._id === id) {
        setSelected(null);
      }
      setMessage({type: 'success', text: `Registration for "${studentName}" deleted.`});
    } catch (err: any) {
      setMessage({type: 'error', text: err.message || 'Error deleting registration.'});
    } finally {
      setDeletingId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Registration Code',
      'Applied At',
      'Student Name',
      'Parent Name',
      'Parent Phone',
      'Email',
      'Academic Stage',
      'Course',
      'Program',
      'Payment Plan',
      'Payment Status',
      'Amount Paid (INR)',
      'Order ID',
      'Transaction ID',
      'Admission ID',
      'Application Status',
      'Notes',
    ];

    const escapeCsv = (value: unknown) => {
      const str = String(value ?? '').replace(/"/g, '""');
      return `"${str}"`;
    };

    const rows = filtered.map((r) => [
      r.registrationCode,
      new Date(r.createdAt).toLocaleString('en-IN'),
      r.studentName,
      r.parentName,
      r.parentPhone,
      r.email,
      r.currentClass,
      r.course,
      r.program,
      r.paymentType,
      r.paymentStatus,
      r.amountPaid,
      r.orderId || '',
      r.transactionId || '',
      r.admissionId || '',
      r.applicationStatus,
      r.notes || '',
    ]);

    const csv = [headers.map(escapeCsv).join(','), ...rows.map((row) => row.map(escapeCsv).join(','))].join('\n');
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vision-academy-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const openDetails = (record: CourseRegistrationRecord) => {
    setSelected(record);
    setNotesDraft(record.notes || '');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display font-black text-2xl text-slate-900 dark:text-white">
            Course Register List
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Track every student who applies for NEET, JEE, or KCET courses along with payment and confirmation status.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={fetchRegistrations}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1220] text-slate-600 dark:text-slate-300 hover:bg-slate-100"
            title="Refresh Registrations"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>Total Applications</span>
            <ClipboardList className="w-4 h-4 text-[#D41922]" />
          </div>
          <p className="mt-2 font-display text-2xl font-black text-slate-900 dark:text-white">
            {summary.total}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>Paid &amp; Confirmed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="mt-2 font-display text-2xl font-black text-emerald-600 dark:text-emerald-400">
            {summary.paidCount}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>Pending Payment</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <p className="mt-2 font-display text-2xl font-black text-amber-600 dark:text-amber-400">
            {summary.pendingCount}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>Fees Collected</span>
            <IndianRupee className="w-4 h-4 text-violet-600" />
          </div>
          <p className="mt-2 font-mono text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            {formatINR(summary.totalCollected)}
          </p>
        </div>
      </div>

      {/* Alert Notification */}
      {message && (
        <div
          className={`p-3 rounded-xl flex items-center justify-between text-xs font-semibold ${
            message.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
              : 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
          }`}
        >
          <span>{message.text}</span>
          <button type="button" onClick={() => setMessage(null)} className="hover:opacity-75">
            ✕
          </button>
        </div>
      )}

      {/* Search & Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="relative lg:col-span-2">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search student, parent, phone, email, or reg ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1220] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D41922]"
          />
        </div>

        <select
          aria-label="Filter by Course"
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
          className="px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1220] text-slate-900 dark:text-white"
        >
          <option value="ALL">All Courses</option>
          <option value="NEET">NEET</option>
          <option value="JEE">JEE</option>
          <option value="KCET">KCET</option>
        </select>

        <select
          aria-label="Filter by Payment Status"
          value={paymentFilter}
          onChange={(e) => setPaymentFilter(e.target.value)}
          className="px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1220] text-slate-900 dark:text-white"
        >
          <option value="ALL">All Payments</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
        </select>

        <select
          aria-label="Filter by Application Status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1220] text-slate-900 dark:text-white"
        >
          <option value="ALL">All Statuses</option>
          {APPLICATION_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* Registrations Table */}
      <div className="rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-xs sm:text-sm text-slate-500">
            Loading course registration list...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <ClipboardList className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
              No course registrations found
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {registrations.length === 0
                ? 'When students apply through the Admission page, their details will appear here automatically.'
                : 'Try clearing or adjusting your search and status filters.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-3.5 px-4">Reg ID / Date</th>
                  <th className="py-3.5 px-4">Student &amp; Parent</th>
                  <th className="py-3.5 px-4">Contact</th>
                  <th className="py-3.5 px-4">Course &amp; Track</th>
                  <th className="py-3.5 px-4">Payment</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs sm:text-sm">
                {filtered.map((item) => (
                  <tr
                    key={item._id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40 transition-colors"
                  >
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <p className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                        {item.registrationCode}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {new Date(item.createdAt).toLocaleString('en-IN', {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-bold text-slate-900 dark:text-white">{item.studentName}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Parent: {item.parentName}
                      </p>
                      <p className="text-[11px] text-slate-400">{item.currentClass}</p>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <a
                        href={`tel:${item.parentPhone}`}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-[#D41922]"
                      >
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span>{item.parentPhone}</span>
                      </a>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                        <Mail className="w-3 h-3 text-slate-400" />
                        <span className="truncate max-w-[180px]">{item.email}</span>
                      </p>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-black uppercase bg-red-50 dark:bg-red-950/50 text-[#D41922] dark:text-amber-400">
                        {item.course}
                      </span>
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-1">
                        {item.program}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold ${getPaymentBadgeClass(
                          item.paymentStatus
                        )}`}
                      >
                        {item.paymentStatus}
                      </span>
                      {item.paymentStatus === 'Paid' ? (
                        <p className="font-mono text-xs font-bold text-slate-900 dark:text-white mt-1">
                          {formatINR(item.amountPaid)} · {item.paymentMethod || 'UPI'}
                        </p>
                      ) : (
                        <p className="text-[11px] text-slate-400 mt-1">{item.paymentType}</p>
                      )}
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <select
                        aria-label={`Update status for ${item.studentName}`}
                        value={item.applicationStatus}
                        disabled={savingId === item._id}
                        onChange={(e) =>
                          handleUpdateRecord(item._id, {
                            applicationStatus: e.target
                              .value as CourseRegistrationRecord['applicationStatus'],
                          })
                        }
                        className={`text-xs font-bold px-2.5 py-1.5 rounded-lg border focus:outline-none ${getApplicationBadgeClass(
                          item.applicationStatus
                        )}`}
                      >
                        {APPLICATION_STATUSES.map((st) => (
                          <option key={st} value={st} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openDetails(item)}
                          className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-sky-600"
                          title="View Details & Notes"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item._id, item.studentName)}
                          disabled={deletingId === item._id}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                          title="Delete Registration"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail & Notes Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Registration Details"
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-mono text-xs font-bold text-[#D41922] dark:text-amber-400">
                  {selected.registrationCode}
                </p>
                <h3 className="font-display font-black text-lg text-slate-900 dark:text-white">
                  {selected.studentName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs sm:text-sm max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 p-4 border border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-[11px] text-slate-400 font-bold uppercase">Course &amp; Track</span>
                  <p className="font-bold text-slate-900 dark:text-white">
                    {selected.course} · {selected.program}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 font-bold uppercase">Academic Stage</span>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    {selected.currentClass}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 font-bold uppercase">Parent / Guardian</span>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    {selected.parentName}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 font-bold uppercase">Mobile</span>
                  <p className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                    {selected.parentPhone}
                  </p>
                </div>
                <div className="col-span-2">
                  <span className="text-[11px] text-slate-400 font-bold uppercase">Email</span>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 break-all">
                    {selected.email}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 p-4 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">Payment Status</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-bold ${getPaymentBadgeClass(
                      selected.paymentStatus
                    )}`}
                  >
                    {selected.paymentStatus}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Payment Plan</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {selected.paymentType}
                  </span>
                </div>
                {selected.amountPaid > 0 && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Amount Paid</span>
                    <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      {formatINR(selected.amountPaid)} ({selected.paymentMethod || 'UPI'})
                    </span>
                  </div>
                )}
                {selected.admissionId && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Admission Ref ID</span>
                    <span className="font-mono text-slate-900 dark:text-white">{selected.admissionId}</span>
                  </div>
                )}
                {selected.orderId && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Cashfree Order ID</span>
                    <span className="font-mono text-slate-900 dark:text-white">{selected.orderId}</span>
                  </div>
                )}
                {selected.transactionId && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Transaction ID</span>
                    <span className="font-mono text-slate-900 dark:text-white">
                      {selected.transactionId}
                    </span>
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="adminRegNotes"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Counsellor / Admin Notes
                </label>
                <textarea
                  id="adminRegNotes"
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Add follow-up remarks, batch assignment, or call notes..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D41922]"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200"
                >
                  Close
                </button>
                <button
                  type="button"
                  disabled={savingId === selected._id}
                  onClick={() => handleUpdateRecord(selected._id, {notes: notesDraft})}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 disabled:opacity-60"
                >
                  {savingId === selected._id ? 'Saving...' : 'Save Notes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
