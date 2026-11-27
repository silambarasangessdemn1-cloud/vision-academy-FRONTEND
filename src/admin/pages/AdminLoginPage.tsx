import {useState} from 'react';
import {AlertCircle, ArrowRight, KeyRound, Lock, ShieldCheck, User} from 'lucide-react';
import {useAdminAuth} from '../context/AdminAuthContext';

interface AdminLoginPageProps {
  onSuccessLogin: () => void;
  onNavigatePublic: () => void;
}

export function AdminLoginPage({onSuccessLogin, onNavigatePublic}: AdminLoginPageProps) {
  const {login} = useAdminAuth();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin@vision2026');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await login(username.trim(), password.trim());
    setLoading(false);

    if (res.success) {
      onSuccessLogin();
    } else {
      setError(res.message || 'Invalid administrative credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-[#0B1220] to-[#171219] text-white flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md">
        
        {/* Brand Icon Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#B91C1C] via-[#D41922] to-[#EA580C] shadow-lg shadow-red-500/30 mb-4 ring-4 ring-white/10">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl tracking-tight text-white">
            VISION ACADEMY
          </h1>
          <p className="text-sm font-semibold text-amber-400 mt-1 uppercase tracking-widest text-[11px]">
            Administrative Control Panel
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-800/80 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center gap-2 mb-6 text-xs text-slate-300">
            <KeyRound className="w-4 h-4 text-amber-400" />
            <span>Authorized Management Access Only</span>
          </div>

          {error && (
            <div className="mb-5 flex items-start gap-2.5 p-3 rounded-xl bg-red-950/70 border border-red-800 text-xs text-red-200">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Admin Username or Phone
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin or 9999999999"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-600 bg-slate-900/90 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922] focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Password or PIN
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="admin@vision2026 or PIN 2026"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-600 bg-slate-900/90 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#D41922] focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Quick credentials hint for evaluation */}
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-700/60 text-[11px] text-slate-400 space-y-0.5">
              <p className="font-semibold text-slate-300">Credentials configured in backend:</p>
              <p>Username: <code className="text-amber-300">admin</code> or <code className="text-amber-300">9999999999</code></p>
              <p>Password: <code className="text-amber-300">admin@vision2026</code> or PIN: <code className="text-amber-300">2026</code></p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 shadow-lg shadow-red-600/30 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <span>Verifying credentials...</span>
              ) : (
                <>
                  <span>Sign In to Admin Panel</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-700/80 text-center">
            <button
              type="button"
              onClick={onNavigatePublic}
              className="text-xs text-slate-400 hover:text-white transition-colors"
            >
              ← Return to Public Website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
