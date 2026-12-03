import {useState} from 'react';
import {
  Building2,
  CreditCard,
  Lock,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import {ACADEMY_INFO, formatINR} from '../data/academyData';
import {PaymentMethod} from '../types';

interface GatewayCheckoutModalProps {
  orderId: string;
  amountINR: number;
  studentName: string;
  courseLabel: string;
  productSku?: string;
  initialMethod: PaymentMethod;
  isVerifying: boolean;
  onConfirm: (method: PaymentMethod) => void;
  onClose: () => void;
}

const BANKS = [
  'State Bank of India',
  'HDFC Bank',
  'ICICI Bank',
  'Axis Bank',
  'Canara Bank',
  'Kotak Mahindra Bank',
];

export function GatewayCheckoutModal({
  orderId,
  amountINR,
  studentName,
  courseLabel,
  productSku,
  initialMethod,
  isVerifying,
  onConfirm,
  onClose,
}: GatewayCheckoutModalProps) {
  const [method, setMethod] = useState<PaymentMethod>(initialMethod);
  const [upiId, setUpiId] = useState('');
  const [upiError, setUpiError] = useState<string | null>(null);
  const [bank, setBank] = useState(BANKS[0]);

  const handleConfirmClick = () => {
    if (method === 'UPI' && upiId.trim() && !upiId.includes('@')) {
      setUpiError('Enter a valid UPI ID (e.g., name@okaxis) or leave blank for sandbox.');
      return;
    }
    setUpiError(null);
    onConfirm(method);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cashfree Payments Checkout Modal"
      className="fixed inset-0 z-50 bg-[#141B29]/75 dark:bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cashfree Branded Header */}
        <div className="bg-gradient-to-r from-[#4C1D95] to-[#6D28D9] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
              <img
                src={ACADEMY_INFO.logoPath}
                alt="Vision Academy"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="text-xs text-white/80 font-medium">Cashfree Payments · Sandbox</p>
              <p className="font-display text-base font-bold leading-tight">
                Vision Academy
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Order Amount Strip */}
        <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="text-xs">
            <p className="font-semibold text-[#141B29] dark:text-white">{studentName}</p>
            <p className="text-slate-500 dark:text-slate-400">{courseLabel}</p>
            <p className="font-mono text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
              {productSku ? `${productSku} · ` : ''}
              {orderId}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Payable</p>
            <p className="font-mono text-xl font-extrabold text-[#141B29] dark:text-white tabular-nums">
              {formatINR(amountINR)}
            </p>
          </div>
        </div>

        {/* Method Selector */}
        <div className="p-5 space-y-4">
          <div className="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/35 px-3.5 py-2.5 text-[11px] text-amber-900 dark:text-amber-200">
            <strong>Sandbox Verification Mode:</strong> Online Cashfree gateway activation is
            pending. No real money will be debited.
          </div>

          <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            {(
              [
                {id: 'UPI', label: 'UPI', icon: Smartphone},
                {id: 'Card', label: 'Card', icon: CreditCard},
                {id: 'NetBanking', label: 'NetBanking', icon: Building2},
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = method === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMethod(tab.id)}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                    active
                      ? 'bg-white dark:bg-slate-900 text-[#141B29] dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {method === 'UPI' && (
            <div className="space-y-2.5">
              <label
                htmlFor="modalUpi"
                className="block text-xs font-semibold text-[#141B29] dark:text-slate-200"
              >
                UPI ID / Mobile Number (Optional in Sandbox)
              </label>
              <input
                id="modalUpi"
                type="text"
                value={upiId}
                onChange={(e) => {
                  setUpiId(e.target.value);
                  if (upiError) setUpiError(null);
                }}
                placeholder="name@okaxis or mobile@ybl"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#141B29] dark:text-slate-100 placeholder:text-slate-400 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#6D28D9]"
              />
              {upiError && (
                <p className="text-xs font-medium text-red-600 dark:text-red-400">{upiError}</p>
              )}
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Supports GPay, PhonePe, Paytm, and BHIM UPI apps.
              </p>
            </div>
          )}

          {method === 'Card' && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900 p-3.5 text-xs text-slate-600 dark:text-slate-300 space-y-1">
              <p className="font-semibold text-[#141B29] dark:text-white">
                Visa / Mastercard / RuPay
              </p>
              <p>Sandbox mode simulates card authorization cleanly without charging a real card.</p>
            </div>
          )}

          {method === 'NetBanking' && (
            <div>
              <label
                htmlFor="modalBank"
                className="block text-xs font-semibold text-[#141B29] dark:text-slate-200 mb-1.5"
              >
                Choose Bank
              </label>
              <select
                id="modalBank"
                value={bank}
                onChange={(e) => setBank(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-[#141B29] dark:text-slate-100"
              >
                {BANKS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            type="button"
            disabled={isVerifying}
            onClick={handleConfirmClick}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#4C1D95] to-[#6D28D9] hover:brightness-110 disabled:opacity-70 transition-all"
          >
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>
              {isVerifying
                ? 'Verifying Payment...'
                : `Confirm ${formatINR(amountINR)} (Sandbox)`}
            </span>
          </button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>Secured by Cashfree Payments</span>
          </p>
        </div>
      </div>
    </div>
  );
}
