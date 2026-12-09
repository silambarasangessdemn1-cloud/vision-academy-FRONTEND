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
    <footer className="bg-[#0B1220] border-t border-slate-800 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: VISION ACADEMY Brand (Span 4) */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[#C81E1E] rounded-lg text-left"
              aria-label="Vision Academy Home"
            >
              <div className="w-12 h-12 rounded-xl bg-white p-1.5 border border-slate-700 flex items-center justify-center shrink-0">
                <img
                  src={ACADEMY_INFO.logoPath}
                  alt="Vision Academy Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-display text-lg font-extrabold tracking-tight text-white leading-none block">
                  VISION <span className="text-red-400">ACADEMY</span>
                </span>
                <p className="mt-1 text-xs font-medium text-slate-400">
                  {ACADEMY_INFO.locationDisplay}
                </p>
              </div>
            </button>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Established coaching institute in Chitradurga providing structured academic guidance,
              concept mastery, and regular test series for NEET, JEE, and KCET aspirants.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => (onNavigateAdmin ? onNavigateAdmin('/admin/login') : onNavigate('home'))}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <span>Admin &amp; Faculty Portal</span>
              </button>
            </div>
          </div>

          {/* Column 2: Quick Links (Span 2) */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="hover:text-white transition-colors text-left"
                >
                  Courses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('achievers')}
                  className="hover:text-white transition-colors text-left"
                >
                  Achievers &amp; Results
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="hover:text-white transition-colors text-left"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('admission')}
                  className="hover:text-white transition-colors text-left"
                >
                  Online Admissions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors text-left"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Courses (Span 3) */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-wider mb-4">
              Coaching Streams
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleCourseClick('NEET')}
                  className="group flex flex-col text-left transition-colors"
                >
                  <span className="font-semibold text-slate-200 group-hover:text-white">
                    NEET Coaching
                  </span>
                  <span className="text-xs text-slate-400">
                    Medical Entrance (Physics, Chem, Bio)
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCourseClick('JEE')}
                  className="group flex flex-col text-left transition-colors"
                >
                  <span className="font-semibold text-slate-200 group-hover:text-white">
                    JEE Main &amp; Advanced
                  </span>
                  <span className="text-xs text-slate-400">
                    Engineering (Physics, Chem, Math)
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCourseClick('KCET')}
                  className="group flex flex-col text-left transition-colors"
                >
                  <span className="font-semibold text-slate-200 group-hover:text-white">
                    KCET Coaching
                  </span>
                  <span className="text-xs text-slate-400">
                    Karnataka Common Entrance Test
                  </span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information (Span 3) */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-wider mb-4">
              Campus &amp; Helpline
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-xs sm:text-sm text-slate-300">{ACADEMY_INFO.locationDisplay}</span>
              </li>
              <li>
                <a
                  href={ACADEMY_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-white hover:text-amber-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{ACADEMY_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={ACADEMY_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-300 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                  <span>{ACADEMY_INFO.email}</span>
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Admission Help</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} Vision Academy, {ACADEMY_INFO.locationDisplay}. All rights reserved.
          </p>
          <p className="font-medium text-slate-400">
            NEET · JEE · KCET · Long-Term &amp; Crash Courses
          </p>
        </div>
      </div>
    </footer>
  );
}
