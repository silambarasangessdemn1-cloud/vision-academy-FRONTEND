import {Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {ACADEMY_INFO, getWhatsAppUrl} from '../data/academyData';
import {CourseOption, ProgramOption} from '../types';

interface ContactPageProps {
  initialCourse?: CourseOption;
  initialProgram?: ProgramOption;
}

export function ContactPage(_props: ContactPageProps) {
  return (
    <div className="bg-white dark:bg-[#090D16] transition-colors duration-200">
      {/* Header */}
      <section className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-[#0B1220] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E] dark:text-red-400">
            Admissions &amp; Academic Enquiries · {ACADEMY_INFO.locationDisplay}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Contact Vision Academy
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Reach out directly for NEET, JEE, or KCET batch details, Long-Term and Crash Course
            options, or academic guidance in {ACADEMY_INFO.locationDisplay}.
          </p>
        </div>
      </section>

      {/* Direct Contact Cards */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Campus Location */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F172A] dark:text-slate-200 flex items-center justify-center">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Campus Location
                </p>
                <p className="mt-1.5 font-display text-lg font-bold text-[#0F172A] dark:text-white">
                  {ACADEMY_INFO.locationDisplay}
                </p>
              </div>
              <p className="mt-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Visit our Chitradurga campus for classroom counseling and admission assistance.
              </p>
            </div>

            {/* Phone Helpline */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F172A] dark:text-slate-200 flex items-center justify-center">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Phone Helpline
                </p>
                <p className="mt-1.5 font-mono text-lg font-bold text-[#0F172A] dark:text-white tabular-nums">
                  {ACADEMY_INFO.phoneDisplay}
                </p>
              </div>
              <a
                href={ACADEMY_INFO.phoneHref}
                className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#B91C1C] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Helpline</span>
              </a>
            </div>

            {/* WhatsApp */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F172A] dark:text-slate-200 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  WhatsApp Support
                </p>
                <p className="mt-1.5 font-display text-lg font-bold text-[#0F172A] dark:text-white">
                  Instant Assistance
                </p>
              </div>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Email */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F172A] dark:text-slate-200 flex items-center justify-center">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Email
                </p>
                <p className="mt-1.5 text-sm sm:text-base font-bold text-[#0F172A] dark:text-white break-all">
                  {ACADEMY_INFO.email}
                </p>
              </div>
              <a
                href={ACADEMY_INFO.emailHref}
                className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
