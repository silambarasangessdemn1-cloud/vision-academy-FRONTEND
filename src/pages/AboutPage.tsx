import {motion} from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Layers,
  Target,
  Users,
} from 'lucide-react';
import {ABOUT_WHY_CHOOSE, ACADEMY_INFO, IMAGES} from '../data/academyData';
import {EnquiryPrefill, PageId} from '../types';
import {AnimatedCard, AnimatedHeading} from '../components/MotionPrimitives';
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

const ICON_COLORS = [
  'bg-[#D41922] text-white',
  'bg-[#0284C7] text-white',
  'bg-[#F59E0B] text-white',
  'bg-[#0EA5E9] text-white',
  'bg-[#B91C1C] text-white',
  'bg-[#D97706] text-white',
];

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div className="bg-white dark:bg-[#090D16] transition-colors duration-200">
      {/* Page Header */}
      <section className="border-b border-slate-100 dark:border-slate-800 bg-gradient-to-b from-amber-50/40 via-sky-50/25 to-white dark:from-[#12192B] dark:via-[#0D1322] dark:to-[#090D16] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wide text-[#D41922] dark:text-amber-400">
            15 Years of Experience · {ACADEMY_INFO.locationDisplay}
            <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
              ·
            </span>
            NEET · JEE · KCET
          </p>
          <AnimatedHeading
            as="h1"
            immediate
            withAccentBar
            className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141B29] dark:text-white tracking-tight"
          >
            About Vision Academy
          </AnimatedHeading>
          <motion.p
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
            className="mt-5 max-w-3xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            An established educational coaching institution in {ACADEMY_INFO.locationDisplay} with
            15 years of experience dedicated to competitive examination preparation, concept mastery,
            and student-focused academic guidance.
          </motion.p>
        </div>
      </section>

      {/* Main Story + Classroom Faculty Photo */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <AnimatedCard index={0} hoverLift={false} className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 shadow-sm min-h-[280px] sm:min-h-[360px]">
                <SafeImage
                  src={IMAGES.aboutFaculty}
                  alt="Senior Vision Academy faculty explaining physics diagrams to students in a bright classroom"
                  className="w-full h-full lg:h-full object-cover"
                  fallbackTitle="Vision Academy Classroom Instruction"
                />
              </div>
            </AnimatedCard>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 p-1.5 border border-slate-200 dark:border-slate-700 shrink-0 shadow-xs flex items-center justify-center">
                  <img
                    src={ACADEMY_INFO.logoPath}
                    alt="Vision Academy Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <AnimatedHeading
                    as="h2"
                    className="font-display text-xl sm:text-2xl font-extrabold text-[#141B29] dark:text-white"
                  >
                    Learn Today, Lead Tomorrow
                  </AnimatedHeading>
                  <p className="text-xs sm:text-sm font-semibold text-[#D41922] dark:text-amber-400">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <AnimatedCard index={0}>
                  <div className="h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#111827] p-4">
                    <p className="font-display text-sm font-bold text-[#141B29] dark:text-white">
                      Concept-Based Learning
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Building deep understanding across Physics, Chemistry, Biology, and Mathematics.
                    </p>
                  </div>
                </AnimatedCard>
                <AnimatedCard index={1}>
                  <div className="h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#111827] p-4">
                    <p className="font-display text-sm font-bold text-[#141B29] dark:text-white">
                      Long-Term &amp; Crash Options
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Flexible structured programs tailored to different preparation timelines.
                    </p>
                  </div>
                </AnimatedCard>
                <AnimatedCard index={2}>
                  <div className="h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#111827] p-4">
                    <p className="font-display text-sm font-bold text-[#141B29] dark:text-white">
                      Regular Practice
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Examination-oriented exercises and revision cycles to reinforce accuracy.
                    </p>
                  </div>
                </AnimatedCard>
                <AnimatedCard index={3}>
                  <div className="h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#111827] p-4">
                    <p className="font-display text-sm font-bold text-[#141B29] dark:text-white">
                      Student-Focused Guidance
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Accessible mentoring that supports every learner’s academic progress.
                    </p>
                  </div>
                </AnimatedCard>
              </div>

              <div className="pt-2 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 transition-all whitespace-nowrap"
                >
                  <span>Explore Our Courses</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-xl text-sm font-semibold text-[#141B29] dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:border-[#D41922] dark:hover:border-amber-400 hover:text-[#D41922] dark:hover:text-amber-400 transition-colors whitespace-nowrap"
                >
                  Contact Admissions
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Vision Academy? */}
      <section className="py-16 lg:py-20 bg-slate-50/70 dark:bg-[#0D1322] border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0284C7] dark:text-sky-400">
              Our Six Pillars
            </p>
            <AnimatedHeading
              as="h2"
              withAccentBar
              className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#141B29] dark:text-white tracking-tight"
            >
              Why Choose Vision Academy?
            </AnimatedHeading>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ABOUT_WHY_CHOOSE.map((card, index) => {
              const Icon = ABOUT_ICONS[index % ABOUT_ICONS.length];
              const colorClass = ICON_COLORS[index % ICON_COLORS.length];
              return (
                <AnimatedCard key={card.title} index={index}>
                  <div className="h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 shadow-2xs hover:shadow-sm transition-shadow duration-150">
                    <div className="flex items-center justify-between gap-4">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center ${colorClass}`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500 tabular-nums">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#141B29] dark:text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
