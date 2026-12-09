import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Compass,
  FileText,
  Layers,
  MessageSquareQuote,
  Target,
  Users,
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
import {SafeImage} from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageId, prefill?: EnquiryPrefill) => void;
}

const FEATURE_ICONS: Record<string, typeof Award> = {
  experience: Award,
  exams: Target,
  'long-term': Layers,
  crash: Zap,
  learning: BookOpen,
  structured: Clock,
};

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Classroom Concept Mastery',
    description:
      'Faculty build strong fundamentals across Physics, Chemistry, Biology, and Mathematics before advancing to complex problem solving.',
    icon: BookOpen,
  },
  {
    step: '02',
    title: 'Structured Practice Modules',
    description:
      'Printed study booklets and topic-wise exercises reinforce daily classroom lessons with examination-pattern questions.',
    icon: FileText,
  },
  {
    step: '03',
    title: 'Timed Mock Assessments',
    description:
      'Chapter-wise tests and full-length OMR practice exams help students improve accuracy, speed, and time management.',
    icon: ClipboardCheck,
  },
  {
    step: '04',
    title: 'Doubt Clarification & Mentoring',
    description:
      'Dedicated faculty doubt-clearing sessions and continuous academic guidance support steady progress for every student.',
    icon: Users,
  },
];

const HOME_FAQS = [
  {
    question: 'How do students apply for admission at Vision Academy?',
    answer:
      'Click "Apply Online" to open the Online Admission Application. After signing in with your student account, select your exam stream (NEET, JEE, or KCET), choose Long-Term or Crash Course, enter student details, and complete either the ₹2,000 Seat Registration Deposit or Full Course Fee.',
  },
  {
    question: 'Which courses and program formats are offered?',
    answer:
      'Vision Academy offers coaching for NEET (Medical), JEE (Engineering), and KCET (Karnataka CET). Each stream is available in two formats: a comprehensive Long-Term Program for thorough syllabus mastery and an intensive Crash Course for final-stage revision and practice.',
  },
  {
    question: 'What is the fee structure for NEET, JEE, and KCET?',
    answer:
      'NEET fees range from ₹15,000 (Crash Course) to ₹45,000 (Long-Term); JEE ranges from ₹16,000 (Crash Course) to ₹48,000 (Long-Term); KCET ranges from ₹12,000 (Crash Course) to ₹32,000 (Long-Term). Every stream can be reserved with a ₹2,000 Seat Registration Deposit.',
  },
  {
    question: 'Where is the campus located and how can parents enquire about batch timings?',
    answer: `Our campus is located in ${ACADEMY_INFO.locationDisplay}. Exact batch schedules and classroom timings are shared during enquiry or registration. Call ${ACADEMY_INFO.phoneDisplay} or email ${ACADEMY_INFO.email} for assistance.`,
  },
];

const HERO_BANNER_SLIDES = [
  {
    src: IMAGES.heroStudents,
    alt: 'Students at Vision Academy Chitradurga preparing for NEET, JEE, and KCET examinations',
    caption: 'Focused Classroom Study Hall · Chitradurga',
  },
  {
    src: IMAGES.courseNeet,
    alt: 'Pre-medical NEET students studying biology and anatomy at Vision Academy',
    caption: 'NEET Medical Entrance Preparation',
  },
  {
    src: IMAGES.courseJee,
    alt: 'Engineering JEE aspirants solving mathematics and physics problems',
    caption: 'JEE Main & Advanced Coaching',
  },
  {
    src: IMAGES.courseKcet,
    alt: 'Students in KCET preparation classroom completing practice modules',
    caption: 'KCET Board & Entrance Alignment',
  },
];

export function HomePage({onNavigate}: HomePageProps) {
  const [coursesList, setCoursesList] = useState<CourseDetail[]>(COURSES);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);

  useEffect(() => {
    fetchLiveCourses().then((data) => {
      if (data && data.length > 0) setCoursesList(data);
    });
  }, []);

  useEffect(() => {
    if (isHeroPaused || HERO_BANNER_SLIDES.length <= 1) return;
    const timer = window.setInterval(() => {
      setHeroSlideIndex((prev) => (prev + 1) % HERO_BANNER_SLIDES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isHeroPaused]);

  const activeHeroSlide = HERO_BANNER_SLIDES[heroSlideIndex];

  return (
    <div className="bg-white dark:bg-[#090D16] transition-colors duration-200">
      {/* 1. Hero Section (One Primary Admission Enquiry CTA) */}
      <section className="border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/60 dark:bg-[#0B1220]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E] dark:text-red-400">
                {ACADEMY_INFO.locationDisplay} · 15 Years of Academic Coaching
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-[1.12]">
                Build Your Future With Vision Academy
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                Structured classroom coaching, concept mastery, and regular examination practice for
                NEET, JEE, and KCET aspirants.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('admission')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#B91C1C] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E]"
                >
                  <span>Enquire &amp; Apply for Admission</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                onMouseEnter={() => setIsHeroPaused(true)}
                onMouseLeave={() => setIsHeroPaused(false)}
                className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-[4/3]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHeroSlide.src}
                    initial={{opacity: 0, x: 24}}
                    animate={{opacity: 1, x: 0}}
                    exit={{opacity: 0, x: -24}}
                    transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
                    className="w-full h-full"
                  >
                    <SafeImage
                      src={activeHeroSlide.src}
                      alt={activeHeroSlide.alt}
                      className="w-full h-full object-cover"
                      fallbackTitle="Vision Academy Study Hall"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/20 to-transparent"
                />

                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3">
                  <p className="text-xs font-medium text-white/95 truncate">
                    {activeHeroSlide.caption}
                  </p>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {HERO_BANNER_SLIDES.map((slide, idx) => {
                      const isActive = idx === heroSlideIndex;
                      return (
                        <button
                          key={slide.src}
                          type="button"
                          onClick={() => setHeroSlideIndex(idx)}
                          aria-label={`View slide ${idx + 1}: ${slide.caption}`}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            isActive ? 'w-5 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Academy Highlights (Verified Data Only) */}
          <div className="mt-10 pt-8 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white">
                <AnimatedCounter target={15} suffix="+" />
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                Years of Coaching Experience
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white">
                NEET · JEE · KCET
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                Medical &amp; Engineering Streams
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white">
                Long-Term &amp; Crash
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                Flexible Batch Formats
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white">
                Chitradurga
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                Karnataka Campus
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Academy Overview (Vision, Mission & Teaching Philosophy) */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#090D16] border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-[4/3]">
                <SafeImage
                  src={IMAGES.aboutFaculty}
                  alt="Senior Vision Academy faculty teaching physics concepts in the classroom"
                  className="w-full h-full object-cover"
                  fallbackTitle="Vision Academy Classroom"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E] dark:text-red-400">
                  Academy Overview
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
                  Learn Today, Lead Tomorrow
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  With 15 years of academic continuity in {ACADEMY_INFO.locationDisplay}, Vision
                  Academy prepares aspiring medical and engineering students for NEET, JEE, and
                  KCET through disciplined classroom instruction and personal mentoring.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] p-4">
                  <h3 className="font-display text-sm font-bold text-[#0F172A] dark:text-white">
                    Our Vision
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Empower students in Chitradurga to compete confidently in national and state
                    entrance examinations.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] p-4">
                  <h3 className="font-display text-sm font-bold text-[#0F172A] dark:text-white">
                    Our Mission
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Deliver structured subject-wise coaching, consistent practice, and accessible
                    faculty guidance.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] p-4">
                  <h3 className="font-display text-sm font-bold text-[#0F172A] dark:text-white">
                    Teaching Philosophy
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Build conceptual clarity before exam speed, reinforced through regular revision
                    and mock tests.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Courses & Programs */}
      <section className="py-16 lg:py-20 bg-slate-50/50 dark:bg-[#0D1322]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E] dark:text-red-400">
                Courses &amp; Programs
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
                Focused Preparation for NEET, JEE &amp; KCET
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E1E] dark:text-red-400 hover:underline whitespace-nowrap shrink-0"
            >
              <span>Compare All Courses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {coursesList.map((course) => (
              <button
                key={course.id}
                type="button"
                onClick={() => onNavigate('courses', {course: course.id})}
                className="group text-left flex flex-col w-full h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden shadow-2xs hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E]"
              >
                <div className="w-full aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 shrink-0">
                  <SafeImage
                    src={course.image}
                    alt={course.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 w-full">
                  <div className="flex items-start justify-between gap-3 min-h-[2.25rem]">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 leading-snug">
                      {course.subjects.join(' · ')}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200/90 dark:border-amber-800/70 font-mono text-xs font-bold text-amber-900 dark:text-amber-300 tabular-nums shrink-0 whitespace-nowrap">
                      {formatINR(Math.min(course.feeCrash, course.feeLongTerm))} –{' '}
                      {formatINR(Math.max(course.feeCrash, course.feeLongTerm))}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-bold text-[#0F172A] dark:text-white group-hover:text-[#C81E1E] dark:group-hover:text-red-400 transition-colors">
                    {course.title} Coaching
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {course.description}
                  </p>

                  <div className="mt-auto pt-5 w-full">
                    <div className="rounded-lg border border-amber-200/90 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/25 p-3.5">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-[11px] font-medium text-amber-900/75 dark:text-amber-300/80">
                            Crash Course
                          </p>
                          <p className="mt-0.5 font-mono text-sm font-bold text-[#0F172A] dark:text-white tabular-nums">
                            {formatINR(course.feeCrash)}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] font-medium text-amber-900/75 dark:text-amber-300/80">
                            Long-Term
                          </p>
                          <p className="mt-0.5 font-mono text-sm font-bold text-[#0F172A] dark:text-white tabular-nums">
                            {formatINR(course.feeLongTerm)}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2.5 pt-2 border-t border-amber-200/70 dark:border-amber-800/50 flex items-center justify-between text-[11px] text-slate-700 dark:text-slate-300">
                        <span>Seat Deposit</span>
                        <strong className="font-mono text-amber-900 dark:text-amber-300 tabular-nums">
                          {formatINR(course.registrationFee)}
                        </strong>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-[#C81E1E] dark:text-red-400">
                      <span>View {course.title} Course Details</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Program Formats: Long-Term & Crash Course */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5">
                  <Compass className="w-5 h-5 text-[#0284C7] dark:text-sky-400" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Comprehensive Track
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0F172A] dark:text-white">
                  Long-Term Program
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Extended preparation schedule featuring systematic subject-wise learning, deep
                  concept development, and regular practice cycles.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#0284C7] dark:text-sky-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Systematic subject-wise learning</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#0284C7] dark:text-sky-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Regular practice and revision cycles</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('programs', {program: 'Long-Term'})}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] dark:text-sky-400 hover:underline"
                >
                  <span>View Long-Term Program</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5">
                  <Zap className="w-5 h-5 text-[#D97706] dark:text-amber-400" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Intensive Track
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0F172A] dark:text-white">
                  Crash Course
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Intensive examination preparation built for rapid concept revision, high-weightage
                  topic focus, and practice-oriented learning.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#D97706] dark:text-amber-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Important topic &amp; quick concept revision</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#D97706] dark:text-amber-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Practice-oriented exam preparation</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('programs', {program: 'Crash Course'})}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#D97706] dark:text-amber-400 hover:underline"
                >
                  <span>View Crash Course</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Vision Academy */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#090D16] border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E] dark:text-red-400">
              Institute Strengths
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Why Students Choose Vision Academy
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_FEATURES.map((item) => {
              const Icon = FEATURE_ICONS[item.id] || Award;
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#111827] p-6"
                >
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-slate-200 flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#0F172A] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Learning Methodology */}
      <section className="py-16 lg:py-20 bg-slate-50/70 dark:bg-[#0D1322] border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E] dark:text-red-400">
              How Students Learn
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Our Four-Stage Learning Methodology
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              A consistent weekly cycle connecting classroom instruction, printed practice modules,
              assessments, and faculty mentoring.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {METHODOLOGY_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F172A] dark:text-slate-200 flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#0F172A] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Student Achievements & Results */}
      <AchieversSlideshow onViewAllResults={() => onNavigate('achievers')} />

      {/* 8. Faculty & Mentorship */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#090D16] border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E] dark:text-red-400">
                Faculty &amp; Mentorship
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
                Dedicated Subject Mentors Across Science Streams
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Our Physics, Chemistry, Biology, and Mathematics departments focus on step-by-step
                concept instruction and small-group doubt-clearing support.
              </p>

              {/* Clearly Identified Placeholder for Individual Faculty Profiles */}
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#111827] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Faculty Profiles — Pending Verified Details
                </p>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Verified faculty names, qualifications, teaching experience, and portraits will be
                  published here once provided by the Vision Academy administration.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-[16/10]">
                <SafeImage
                  src={IMAGES.gallerySession}
                  alt="Faculty mentoring students during a small-group doubt-clearing session"
                  className="w-full h-full object-cover"
                  fallbackTitle="Faculty Doubt-Clearing Session"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Student & Parent Testimonials */}
      <section className="py-14 lg:py-16 bg-slate-50/70 dark:bg-[#0D1322] border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E] dark:text-red-400">
              Student &amp; Parent Voices
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Testimonials
            </h2>
          </div>

          <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111827] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-11 h-11 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center shrink-0">
              <MessageSquareQuote className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Verified Testimonials — Pending Client Submission
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Genuine student and parent feedback with verified batch details will be displayed
                here once submitted by Vision Academy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Frequently Asked Questions */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#090D16] border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E] dark:text-red-400">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Admissions, Courses &amp; Fee Details
            </h2>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#111827]">
            {HOME_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 dark:hover:bg-slate-900/50 transition-colors"
                  >
                    <span className="font-display text-sm sm:text-base font-semibold text-[#0F172A] dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
