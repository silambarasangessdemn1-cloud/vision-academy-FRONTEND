import {useEffect, useState} from 'react';
import {ArrowRight, Phone} from 'lucide-react';
import {ACADEMY_INFO} from '../data/academyData';
import {EnquiryPrefill, PageId} from '../types';
import {fetchLiveAdmission} from '../services/apiService';

interface AdmissionBannerSectionProps {
  onNavigate: (page: PageId, prefill?: EnquiryPrefill) => void;
}

export function AdmissionBannerSection({onNavigate}: AdmissionBannerSectionProps) {
  const [admissionNotice, setAdmissionNotice] = useState<{
    badgeText?: string;
    title?: string;
    description?: string;
  } | null>(null);

  useEffect(() => {
    fetchLiveAdmission().then((data) => {
      if (data) setAdmissionNotice(data);
    });
  }, []);

  return (
    <section
      aria-label="Admissions Open"
      className="py-12 lg:py-16 bg-slate-50 dark:bg-[#0B1220] border-t border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0F172A] dark:bg-[#111827] border border-slate-800 p-7 sm:p-10 lg:p-12 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                {admissionNotice?.badgeText || 'Admissions Open 2026–27'} · {ACADEMY_INFO.locationDisplay}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {admissionNotice?.title || 'Begin Your Preparation at Vision Academy'}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {admissionNotice?.description ||
                  'Apply online for NEET, JEE, or KCET Long-Term and Crash Course batches in Chitradurga.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('admission')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#B91C1C] transition-colors whitespace-nowrap"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={ACADEMY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-medium text-slate-200 border border-slate-700 hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span className="font-mono tabular-nums">{ACADEMY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
