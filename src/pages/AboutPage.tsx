import {
  Award,
  BookOpen,
  Compass,
  Layers,
  Target,
  Users,
} from 'lucide-react';
import {ABOUT_WHY_CHOOSE, ACADEMY_INFO, IMAGES} from '../data/academyData';
import {EnquiryPrefill, PageId} from '../types';
import {SafeImage} from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageId, prefill?: EnquiryPrefill) => void;
}

const ABOUT_ICONS = [
  Award,
  Target,
  Layers,
  BookOpen,
  Compass,
  Users,
];

export function AboutPage({onNavigate: _onNavigate}: AboutPageProps) {
  return (
    <div className="bg-white dark:bg-[#090D16] transition-colors duration-200">
      {/* Page Header */}
      <section className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-[#0B1220] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E] dark:text-red-400">
            {ACADEMY_INFO.locationDisplay} · 15 Years of Academic Coaching
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            About Vision Academy
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            An established coaching institution in {ACADEMY_INFO.locationDisplay} dedicated to
            NEET, JEE, and KCET preparation, concept mastery, and disciplined academic mentoring.
          </p>
        </div>
      </section>

      {/* Main Story + Classroom Faculty Photo */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 aspect-[4/3]">
                <SafeImage
                  src={IMAGES.aboutFaculty}
                  alt="Senior Vision Academy faculty explaining physics diagrams to students in a bright classroom"
                  className="w-full h-full object-cover"
                  fallbackTitle="Vision Academy Classroom Instruction"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 p-1.5 border border-slate-200 dark:border-slate-700 shrink-0 flex items-center justify-center">
                  <img
                    src={ACADEMY_INFO.logoPath}
                    alt="Vision Academy Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white">
                    Learn Today, Lead Tomorrow
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                    15 Years of Academic Excellence · {ACADEMY_INFO.locationDisplay}
                  </p>
                </div>
              </div>

              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                With 15 years of academic coaching experience, Vision Academy guides aspiring medical
                and engineering students through systematic preparation for NEET, JEE, and KCET. Our
                teaching emphasizes concept-based learning before speed, reinforced by regular
                practice and consistent faculty support.
              </p>

              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Whether students join our comprehensive Long-Term batches or intensive Crash Course
                programs, every learner receives structured study modules, regular mock assessments,
                and accessible doubt-clearing mentorship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Vision Academy? */}
      <section className="py-16 lg:py-20 bg-slate-50/70 dark:bg-[#0D1322] border-t border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E] dark:text-red-400">
              Our Six Pillars
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Why Choose Vision Academy?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ABOUT_WHY_CHOOSE.map((card, index) => {
              const Icon = ABOUT_ICONS[index % ABOUT_ICONS.length];
              return (
                <div
                  key={card.title}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F172A] dark:text-slate-200 flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#0F172A] dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
