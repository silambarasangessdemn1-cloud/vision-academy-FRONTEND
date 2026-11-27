import {useEffect, useState} from 'react';
import {ArrowRight, GraduationCap, MessageCircle, Phone} from 'lucide-react';
import {ACADEMY_INFO, COURSES, getWhatsAppUrl} from '../data/academyData';
import {CourseDetail, EnquiryPrefill, PageId} from '../types';
import {fetchLiveAdmission, fetchLiveCourses} from '../services/apiService';
import {AnimatedCard, AnimatedHeading} from './MotionPrimitives';

interface AdmissionBannerSectionProps {
  onNavigate: (page: PageId, prefill?: EnquiryPrefill) => void;
}

export function AdmissionBannerSection({onNavigate}: AdmissionBannerSectionProps) {
  const [coursesList, setCoursesList] = useState<CourseDetail[]>(COURSES);
  const [admissionNotice, setAdmissionNotice] = useState<any>(null);

  useEffect(() => {
    fetchLiveCourses().then((data) => {
      if (data && data.length > 0) setCoursesList(data);
    });
    fetchLiveAdmission().then((data) => {
      if (data) setAdmissionNotice(data);
    });
  }, []);
  return (
    <section
      aria-label="Admissions Open"
      className="py-14 lg:py-16 bg-white dark:bg-[#090D16] border-t border-slate-100 dark:border-slate-800/80 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedCard hoverLift={false}>
          <div className="rounded-2xl border border-amber-200/80 dark:border-slate-700/80 bg-gradient-to-br from-red-50/70 via-amber-50/60 to-sky-50/70 dark:from-[#171219] dark:via-[#151A28] dark:to-[#0E1826] p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#D41922] dark:text-amber-400">
                  <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {admissionNotice?.badgeText || 'Admissions Open'} · {ACADEMY_INFO.locationDisplay} · Online Registration
                  </span>
                </div>

                <AnimatedHeading
                  as="h2"
                  withAccentBar
                  className="font-display text-2xl sm:text-3xl font-extrabold text-[#141B29] dark:text-white tracking-tight"
                >
                  {admissionNotice?.title || 'Ready to Join Vision Academy? Complete Your Admission Online'}
                </AnimatedHeading>

                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-2xl">
                  {admissionNotice?.description ||
                    'Reserve your seat for NEET, JEE, or KCET Long-Term and Crash Course batches in Chitradurga. Select your preferred stream to proceed with online admission and instant confirmation.'}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-[#141B29] dark:text-slate-200">
                  {coursesList.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onNavigate('admission', {course: c.id})}
                      className="inline-flex items-center gap-1.5 hover:text-[#D41922] dark:hover:text-amber-400 transition-colors"
                    >
                      <span className={`font-bold ${c.accentText}`}>{c.title}</span>
                      <span className="text-slate-500 dark:text-slate-400">
                        · Long-Term &amp; Crash
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('admission')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 shadow-sm transition-all whitespace-nowrap"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5">
                  <a
                    href={ACADEMY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#141B29] dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:border-[#D41922] dark:hover:border-amber-400 transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#D41922] dark:text-red-400" aria-hidden="true" />
                    <span className="font-mono tabular-nums">{ACADEMY_INFO.phoneDisplay}</span>
                  </a>

                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Help</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </AnimatedCard>
      </div>
    </section>
  );
}
