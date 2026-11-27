import {Mail, MapPin, MessageCircle, Phone, ShieldCheck} from 'lucide-react';
import {ACADEMY_INFO, getWhatsAppUrl} from '../data/academyData';
import {CourseOption, EnquiryPrefill, PageId} from '../types';

interface FooterProps {
  onNavigate: (page: PageId, prefill?: EnquiryPrefill) => void;
  onNavigateAdmin?: (path: string) => void;
}

export function Footer({onNavigate, onNavigateAdmin}: FooterProps) {
  const handleCourseClick = (course: CourseOption) => {
    onNavigate('courses', {course});
  };

  return (
    <footer className="bg-gradient-to-br from-[#E0F2FE] via-[#F0F9FF] to-[#FEF3C7] dark:from-[#0B1220] dark:via-[#0F172A] dark:to-[#1C1917] border-t border-sky-200/80 dark:border-slate-800 text-[#141B29] dark:text-slate-100 transition-colors duration-200">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#D41922] via-[#F59E0B] to-[#0EA5E9]"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: VISION ACADEMY Brand (Span 4) */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[#D41922] rounded-xl text-left"
              aria-label="Vision Academy Home"
            >
              <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 p-1.5 border border-slate-200 dark:border-slate-700 shadow-xs flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <img
                  src={ACADEMY_INFO.logoPath}
                  alt="Vision Academy Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-display text-lg font-black tracking-tight text-[#141B29] dark:text-white leading-none">
                    VISION
                  </span>
                  <span className="font-display text-lg font-black tracking-tight bg-gradient-to-r from-[#D41922] to-[#EA580C] bg-clip-text text-transparent leading-none">
                    ACADEMY
                  </span>
                </div>
                <p className="mt-1 text-xs font-bold text-[#D41922] dark:text-amber-400 tracking-wide">
                  15 Years of Excellence · {ACADEMY_INFO.locationDisplay}
                </p>
              </div>
            </button>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm">
              An established coaching institute in Chitradurga, Karnataka providing structured
              academic guidance, concept mastery, and regular test series for NEET, JEE, and KCET aspirants.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigateAdmin ? onNavigateAdmin('/admin/login') : onNavigate('home')}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:text-[#D41922] dark:text-slate-400 dark:hover:text-amber-400 bg-white/60 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
                <span>Admin &amp; Faculty Portal</span>
              </button>
            </div>
          </div>

          {/* Column 2: Quick Links (Span 2) */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-bold text-[#141B29] dark:text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#D41922] dark:hover:text-amber-400 transition-colors text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#D41922] dark:hover:text-amber-400 transition-colors text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="hover:text-[#D41922] dark:hover:text-amber-400 transition-colors text-left"
                >
                  Courses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('programs', {program: 'Long-Term'})}
                  className="hover:text-[#D41922] dark:hover:text-amber-400 transition-colors text-left"
                >
                  Long-Term Courses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('programs', {program: 'Crash Course'})}
                  className="hover:text-[#D41922] dark:hover:text-amber-400 transition-colors text-left"
                >
                  Crash Courses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="hover:text-[#D41922] dark:hover:text-amber-400 transition-colors text-left"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('admission')}
                  className="hover:text-[#D41922] dark:hover:text-amber-400 transition-colors text-left"
                >
                  Online Admissions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#D41922] dark:hover:text-amber-400 transition-colors text-left"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Courses (Span 3) */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold text-[#141B29] dark:text-white uppercase tracking-wider mb-4">
              Coaching Streams
            </h4>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => handleCourseClick('NEET')}
                  className="group flex flex-col text-left hover:text-[#0284C7] dark:hover:text-sky-400 transition-colors"
                >
                  <span className="font-bold text-[#141B29] dark:text-white group-hover:text-[#0284C7] dark:group-hover:text-sky-400">
                    NEET Coaching
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Medical Entrance (Physics, Chem, Bio)
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCourseClick('JEE')}
                  className="group flex flex-col text-left hover:text-[#D41922] dark:hover:text-red-400 transition-colors"
                >
                  <span className="font-bold text-[#141B29] dark:text-white group-hover:text-[#D41922] dark:group-hover:text-red-400">
                    JEE Main &amp; Advanced
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Engineering (Physics, Chem, Math)
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCourseClick('KCET')}
                  className="group flex flex-col text-left hover:text-[#D97706] dark:hover:text-amber-400 transition-colors"
                >
                  <span className="font-bold text-[#141B29] dark:text-white group-hover:text-[#D97706] dark:group-hover:text-amber-400">
                    KCET Coaching
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Karnataka Common Entrance Test
                  </span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information (Span 3) */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold text-[#141B29] dark:text-white uppercase tracking-wider mb-4">
              Campus &amp; Helpline
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#D97706] dark:text-amber-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-xs sm:text-sm font-medium">{ACADEMY_INFO.locationDisplay}</span>
              </li>
              <li>
                <a
                  href={ACADEMY_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#141B29] dark:text-slate-100 hover:text-[#D41922] dark:hover:text-amber-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D41922] dark:text-red-400 shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{ACADEMY_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={ACADEMY_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-sky-400 transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#0284C7] dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span>{ACADEMY_INFO.email}</span>
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-xs transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Admission Help</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-sky-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} Vision Academy, {ACADEMY_INFO.locationDisplay}. All rights reserved.
          </p>
          <p className="font-medium">
            NEET · JEE · KCET · Long-Term &amp; Crash Courses
          </p>
        </div>
      </div>
    </footer>
  );
}
