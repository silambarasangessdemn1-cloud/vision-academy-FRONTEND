import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Layers,
  Mail,
  MapPin,
  Phone,
  Target,
  Zap,
} from 'lucide-react';
import {
  ACADEMY_INFO,
  COURSES,
  formatINR,
  IMAGES,
  WHY_CHOOSE_FEATURES,
} from '../data/academyData';
import {CourseDetail, EnquiryPrefill, PageId} from '../types';
import {fetchLiveCourses} from '../services/apiService';
import {AchieversSlideshow} from '../components/AchieversSlideshow';
import {AnimatedCounter} from '../components/AnimatedCounter';
import {AnimatedCard, AnimatedHeading} from '../components/MotionPrimitives';
import {SafeImage} from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageId, prefill?: EnquiryPrefill) => void;
}

const FEATURE_ICONS = {
  experience: Award,
  exams: Target,
  'long-term': Clock,
  crash: Zap,
  learning: BookOpen,
  structured: Layers,
} as const;

const TONE_STYLES = {
  navy: 'bg-[#D41922] text-white',
  royal: 'bg-[#0284C7] text-white',
  sky: 'bg-[#0EA5E9] text-white',
  amber: 'bg-[#F59E0B] text-white',
} as const;

export function HomePage({onNavigate}: HomePageProps) {
  const [coursesList, setCoursesList] = useState<CourseDetail[]>(COURSES);

  useEffect(() => {
    fetchLiveCourses().then((data) => {
      if (data && data.length > 0) setCoursesList(data);
    });
  }, []);

  return (
    <div className="bg-white dark:bg-[#090D16] transition-colors duration-200">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-100 dark:border-slate-800/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-gradient-to-b from-amber-50/45 via-sky-50/35 to-white dark:from-[#12192B] dark:via-[#0D1322] dark:to-[#090D16]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <motion.p
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                className="text-xs sm:text-sm font-semibold tracking-wide text-[#D41922] dark:text-amber-400 mb-4"
              >
                {ACADEMY_INFO.locationDisplay}
                <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">·</span>
                15 Years of Experience
                <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">·</span>
                NEET · JEE · KCET
              </motion.p>

              <AnimatedHeading
                as="h1"
                immediate
                delay={0.05}
                className="font-display font-extrabold tracking-tight text-[#141B29] dark:text-white leading-[1.12] max-w-2xl"
              >
                <span style={{fontSize: 'clamp(1.9rem, 4.5vw, 3.75rem)'}} className="block">
                  Build Your Future With{' '}
                  <span className="bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#F59E0B] bg-clip-text text-transparent">
                    Vision Academy
                  </span>
                </span>
              </AnimatedHeading>

              <motion.p
                initial={{opacity: 0, y: 14}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
                className="mt-5 text-base sm:text-xl font-semibold text-[#141B29]/90 dark:text-slate-100 leading-snug max-w-xl"
              >
                15 Years of Experience in Excellence. Your Journey to NEET, JEE &amp; KCET Starts Here!
              </motion.p>

              <motion.p
                initial={{opacity: 0, y: 14}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
                className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl"
              >
                Get expert academic guidance, structured preparation, experienced faculty support and
                focused coaching in <strong className="text-[#141B29] dark:text-white">{ACADEMY_INFO.locationDisplay}</strong>.
              </motion.p>

              {/* Prominent Campus Location Strip */}
              <motion.div
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.4, delay: 0.22, ease: [0.16, 1, 0.3, 1]}}
                className="mt-5 inline-flex items-center gap-2.5 self-start rounded-xl border border-amber-200/80 dark:border-slate-700 bg-amber-50/70 dark:bg-slate-800/80 px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-[#141B29] dark:text-slate-100"
              >
                <MapPin className="w-4 h-4 text-[#D41922] dark:text-amber-400 shrink-0" aria-hidden="true" />
                <span>Campus: {ACADEMY_INFO.locationDisplay}</span>
              </motion.div>

              {/* Hero Action Buttons */}
              <motion.div
                initial={{opacity: 0, y: 14}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.4, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
                className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 shadow-sm transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D41922]"
                >
                  <span>Explore Our Courses</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('admission')}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-semibold text-[#141B29] dark:text-white bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:border-[#D41922] dark:hover:border-amber-400 hover:text-[#D41922] dark:hover:text-amber-400 transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D41922]"
                >
                  Apply Online
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center px-4 py-3.5 rounded-xl text-sm font-semibold text-[#0284C7] dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-slate-800/80 transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                >
                  Contact Us
                </button>
              </motion.div>
            </div>

            {/* Right Visual Column */}
            <motion.div
              initial={{opacity: 0, scale: 0.98}}
              animate={{opacity: 1, scale: 1}}
              transition={{duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-6 flex"
            >
              <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 shadow-sm min-h-[300px] sm:min-h-[380px] lg:min-h-[440px]">
                <SafeImage
                  src={IMAGES.heroStudents}
                  alt="Students at Vision Academy Chitradurga preparing for NEET, JEE, and KCET examinations"
                  className="w-full h-full lg:h-full object-cover"
                  fallbackTitle="Vision Academy Study Hall"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141B29]/75 via-[#141B29]/25 to-transparent"
                />

                <motion.div
                  initial={{opacity: 0, y: -10}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.4, delay: 0.3, ease: [0.16, 1, 0.3, 1]}}
                  className="absolute top-4 left-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border border-slate-200/90 dark:border-slate-700 rounded-xl px-4 py-2.5 shadow-sm"
                >
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Chitradurga, Karnataka
                  </p>
                  <p className="font-display text-sm font-bold text-[#D41922] dark:text-amber-400">
                    15+ Years of Coaching
                  </p>
                </motion.div>

                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
                  <motion.div
                    initial={{opacity: 0, y: 12}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.4, delay: 0.35, ease: [0.16, 1, 0.3, 1]}}
                    className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border border-slate-200/90 dark:border-slate-700 rounded-xl px-4 py-2.5 shadow-sm"
                  >
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Competitive Tracks
                    </p>
                    <p className="font-display text-sm font-bold text-[#141B29] dark:text-white">
                      NEET · JEE · KCET
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{opacity: 0, y: 12}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.4, delay: 0.42, ease: [0.16, 1, 0.3, 1]}}
                    className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border border-slate-200/90 dark:border-slate-700 rounded-xl px-4 py-2.5 shadow-sm"
                  >
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Study Formats
                    </p>
                    <p className="font-display text-sm font-bold text-[#0284C7] dark:text-sky-400">
                      Long-Term &amp; Crash Courses
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 4-Column Achievement Highlights Bar */}
          <div className="mt-8 sm:mt-10 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <AnimatedCard index={0} immediate>
              <div className="h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-6 shadow-2xs hover:border-[#D41922]/50 transition-colors">
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#D41922] dark:text-red-400">
                  <AnimatedCounter target={15} suffix="+" />
                </p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-[#141B29] dark:text-white">
                  Years of Experience
                </p>
                <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-tight">
                  Dedicated coaching in Chitradurga
                </p>
              </div>
            </AnimatedCard>

            <AnimatedCard index={1} immediate>
              <button
                type="button"
                onClick={() => onNavigate('courses', {course: 'NEET'})}
                className="w-full h-full text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-6 shadow-2xs hover:border-[#0EA5E9] transition-colors focus-visible:outline-2 focus-visible:outline-[#0284C7] flex flex-col justify-between"
              >
                <div>
                  <p className="font-display text-xl sm:text-2xl font-extrabold text-[#0284C7] dark:text-sky-400">
                    NEET
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[#141B29] dark:text-white">
                    NEET Coaching
                  </p>
                  <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-tight">
                    Physics, Chemistry &amp; Biology
                  </p>
                </div>
                {(() => {
                  const c = coursesList.find((item) => item.id === 'NEET') || COURSES[0];
                  return (
                    <span className="mt-2.5 inline-flex w-fit items-center px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200/90 dark:border-amber-800/70 font-mono text-[11px] font-bold text-amber-900 dark:text-amber-300 tabular-nums">
                      {formatINR(Math.min(c.feeCrash, c.feeLongTerm))} –{' '}
                      {formatINR(Math.max(c.feeCrash, c.feeLongTerm))}
                    </span>
                  );
                })()}
              </button>
            </AnimatedCard>

            <AnimatedCard index={2} immediate>
              <button
                type="button"
                onClick={() => onNavigate('courses', {course: 'JEE'})}
                className="w-full h-full text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-6 shadow-2xs hover:border-[#D41922] transition-colors focus-visible:outline-2 focus-visible:outline-[#D41922] flex flex-col justify-between"
              >
                <div>
                  <p className="font-display text-xl sm:text-2xl font-extrabold text-[#D41922] dark:text-red-400">
                    JEE
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[#141B29] dark:text-white">
                    JEE Coaching
                  </p>
                  <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-tight">
                    Physics, Chemistry &amp; Math
                  </p>
                </div>
                {(() => {
                  const c = coursesList.find((item) => item.id === 'JEE') || COURSES[1];
                  return (
                    <span className="mt-2.5 inline-flex w-fit items-center px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200/90 dark:border-amber-800/70 font-mono text-[11px] font-bold text-amber-900 dark:text-amber-300 tabular-nums">
                      {formatINR(Math.min(c.feeCrash, c.feeLongTerm))} –{' '}
                      {formatINR(Math.max(c.feeCrash, c.feeLongTerm))}
                    </span>
                  );
                })()}
              </button>
            </AnimatedCard>

            <AnimatedCard index={3} immediate>
              <button
                type="button"
                onClick={() => onNavigate('courses', {course: 'KCET'})}
                className="w-full h-full text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-6 shadow-2xs hover:border-[#F59E0B] transition-colors focus-visible:outline-2 focus-visible:outline-[#D97706] flex flex-col justify-between"
              >
                <div>
                  <p className="font-display text-xl sm:text-2xl font-extrabold text-[#D97706] dark:text-amber-400">
                    KCET
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[#141B29] dark:text-white">
                    KCET Coaching
                  </p>
                  <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-tight">
                    State entrance preparation
                  </p>
                </div>
                {(() => {
                  const c = coursesList.find((item) => item.id === 'KCET') || COURSES[2];
                  return (
                    <span className="mt-2.5 inline-flex w-fit items-center px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200/90 dark:border-amber-800/70 font-mono text-[11px] font-bold text-amber-900 dark:text-amber-300 tabular-nums">
                      {formatINR(Math.min(c.feeCrash, c.feeLongTerm))} –{' '}
                      {formatINR(Math.max(c.feeCrash, c.feeLongTerm))}
                    </span>
                  );
                })()}
              </button>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* Coaching Streams Preview */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#090D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#D41922] dark:text-red-400">
                Our Coaching Streams
              </p>
              <AnimatedHeading
                as="h2"
                withAccentBar
                className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#141B29] dark:text-white tracking-tight"
              >
                Focused Preparation for NEET, JEE &amp; KCET
              </AnimatedHeading>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D41922] dark:text-amber-400 hover:text-[#141B29] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Course Details</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {coursesList.map((course, index) => (
              <AnimatedCard key={course.id} index={index} className="flex">
                <article className="group flex flex-col w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden shadow-2xs hover:shadow-md transition-shadow duration-200">
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-900">
                    <SafeImage
                      src={course.image}
                      alt={course.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center px-3 py-1 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs border border-amber-300/90 dark:border-amber-700/80 font-mono text-xs font-extrabold text-amber-900 dark:text-amber-300 shadow-sm tabular-nums">
                      {formatINR(Math.min(course.feeCrash, course.feeLongTerm))} –{' '}
                      {formatINR(Math.max(course.feeCrash, course.feeLongTerm))}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {course.number}
                      <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                        /
                      </span>
                      {course.subjects.join(' · ')}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-extrabold text-[#141B29] dark:text-white">
                      {course.title} Coaching
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                      {course.description}
                    </p>

                    <div className="mt-4 rounded-xl border border-amber-200/90 dark:border-amber-800/70 bg-amber-50/75 dark:bg-amber-950/30 p-3">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wide text-amber-900/70 dark:text-amber-300/80">
                            Crash Course
                          </p>
                          <p className="font-mono text-sm font-extrabold text-[#141B29] dark:text-white tabular-nums">
                            {formatINR(course.feeCrash)}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wide text-amber-900/70 dark:text-amber-300/80">
                            Long-Term
                          </p>
                          <p className="font-mono text-sm font-extrabold text-[#141B29] dark:text-white tabular-nums">
                            {formatINR(course.feeLongTerm)}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2 pt-2 border-t border-amber-200/70 dark:border-amber-800/50 flex items-center justify-between text-[11px]">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          Seat Deposit:{' '}
                          <strong className="font-mono text-amber-900 dark:text-amber-300">
                            {formatINR(course.registrationFee)}
                          </strong>
                        </span>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          Admissions Open
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('courses', {course: course.id})}
                        className={`text-sm font-semibold ${course.accentText} hover:text-[#141B29] dark:hover:text-white transition-colors whitespace-nowrap`}
                      >
                        Explore {course.title}
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('admission', {course: course.id})}
                        className={`px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r ${course.accentGradient} hover:brightness-110 transition-all whitespace-nowrap`}
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>
                </article>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Achievers Automatic Slideshow */}
      <AchieversSlideshow />

      {/* Why Choose Us Section */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#090D16] border-t border-slate-100 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0284C7] dark:text-sky-400">
              Why Choose Us
            </p>
            <AnimatedHeading
              as="h2"
              withAccentBar
              className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#141B29] dark:text-white tracking-tight"
            >
              Built Around Structured Learning &amp; Academic Guidance
            </AnimatedHeading>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Every aspect of Vision Academy is structured to help students in Chitradurga build
              lasting conceptual understanding and steady examination confidence.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_FEATURES.map((item, index) => {
              const Icon = FEATURE_ICONS[item.id];
              return (
                <AnimatedCard key={item.id} index={index}>
                  <div className="h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 shadow-2xs hover:shadow-sm transition-shadow">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${TONE_STYLES[item.tone]}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#141B29] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Long-Term & Crash Course Comparison Callout */}
      <section className="py-16 lg:py-20 bg-slate-50/70 dark:bg-[#0D1322] border-y border-slate-100 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <AnimatedCard index={0} className="flex">
              <div className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-7 sm:p-8 flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="flex items-center gap-3 text-[#0284C7] dark:text-sky-400">
                    <Compass className="w-5 h-5" aria-hidden="true" />
                    <span className="text-xs font-semibold">Comprehensive Track</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-extrabold text-[#141B29] dark:text-white">
                    Long-Term Program
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Extended preparation schedule featuring systematic subject-wise learning, deep
                    concept development, and regular practice cycles.
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm text-[#141B29] dark:text-slate-200">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0284C7] dark:text-sky-400 shrink-0" aria-hidden="true" />
                      <span>Systematic subject-wise learning</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0284C7] dark:text-sky-400 shrink-0" aria-hidden="true" />
                      <span>Regular practice and revision</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('programs', {program: 'Long-Term'})}
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0284C7] to-[#0EA5E9] hover:brightness-110 transition-all whitespace-nowrap"
                  >
                    Explore Long-Term
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', {program: 'Long-Term'})}
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold text-[#141B29] dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:border-[#0284C7] dark:hover:border-sky-400 hover:text-[#0284C7] dark:hover:text-sky-400 transition-colors whitespace-nowrap"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </AnimatedCard>

            <AnimatedCard index={1} className="flex">
              <div className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-7 sm:p-8 flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="flex items-center gap-3 text-[#D97706] dark:text-amber-400">
                    <Zap className="w-5 h-5" aria-hidden="true" />
                    <span className="text-xs font-semibold">Intensive Track</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-extrabold text-[#141B29] dark:text-white">
                    Crash Course
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Intensive examination preparation built for rapid concept revision, important
                    topic focus, and practice-oriented learning.
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm text-[#141B29] dark:text-slate-200">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D97706] dark:text-amber-400 shrink-0" aria-hidden="true" />
                      <span>Important topic &amp; quick concept revision</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D97706] dark:text-amber-400 shrink-0" aria-hidden="true" />
                      <span>Practice-oriented exam preparation</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('programs', {program: 'Crash Course'})}
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#D97706] to-[#F59E0B] hover:brightness-105 transition-all whitespace-nowrap"
                  >
                    Explore Crash Course
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', {program: 'Crash Course'})}
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold text-[#141B29] dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:border-[#D97706] dark:hover:border-amber-400 hover:text-[#D97706] dark:hover:text-amber-400 transition-colors whitespace-nowrap"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* Chitradurga, Karnataka Location & Heritage Showcase (Towards Bottom of Homepage) */}
      <section
        aria-label="Vision Academy Location in Chitradurga, Karnataka"
        className="py-16 lg:py-20 bg-white dark:bg-[#090D16]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#D41922] dark:text-amber-400">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Our Campus Location · {ACADEMY_INFO.locationDisplay}</span>
              </p>
              <AnimatedHeading
                as="h2"
                withAccentBar
                className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#141B29] dark:text-white tracking-tight"
              >
                Proudly Serving Aspirants in Chitradurga, Karnataka
              </AnimatedHeading>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Located in the historic Fort City of Chitradurga, Karnataka, Vision Academy blends
                15 years of disciplined academic mentorship with an accessible, student-friendly
                learning environment.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={ACADEMY_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#141B29] dark:text-white bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#D41922] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#D41922] dark:text-red-400" aria-hidden="true" />
                <span className="font-mono tabular-nums">{ACADEMY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={ACADEMY_INFO.emailHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#0284C7] dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 hover:brightness-95 transition-all whitespace-nowrap"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{ACADEMY_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Wide Chitradurga Fort Vista */}
            <AnimatedCard index={0} className="lg:col-span-7 flex">
              <figure className="group relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 shadow-sm min-h-[280px] sm:min-h-[360px]">
                <SafeImage
                  src={IMAGES.chitradurgaFort}
                  alt="Panoramic golden hour view of historic Chitradurga Fort in Karnataka"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  fallbackTitle="Chitradurga Fort, Karnataka"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                />
                <figcaption className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-semibold text-amber-300">
                    Chitradurga, Karnataka
                  </p>
                  <p className="mt-0.5 font-display text-lg sm:text-xl font-bold">
                    Iconic Heritage of the Fort City — Inspiring Determination &amp; Excellence
                  </p>
                </figcaption>
              </figure>
            </AnimatedCard>

            {/* Chitradurga Academic Campus Boulevard */}
            <AnimatedCard index={1} className="lg:col-span-5 flex">
              <figure className="group relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 shadow-sm min-h-[280px] sm:min-h-[360px]">
                <SafeImage
                  src={IMAGES.chitradurgaCampus}
                  alt="Academic boulevard and hillside view in Chitradurga, Karnataka"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  fallbackTitle="Chitradurga Academic Environment"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                />
                <figcaption className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-semibold text-sky-300">
                    Vision Academy Campus
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold">
                    Focused Classrooms in Chitradurga, Karnataka
                  </p>
                </figcaption>
              </figure>
            </AnimatedCard>
          </div>
        </div>
      </section>
    </div>
  );
}
