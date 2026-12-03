import {useEffect, useMemo, useState} from 'react';
import {motion} from 'motion/react';
import type {ColDef, ICellRendererParams} from 'ag-grid-community';
import {ArrowRight, BookOpen, CheckCircle2} from 'lucide-react';
import {COURSES, formatINR} from '../data/academyData';
import {CourseDetail, CourseOption, EnquiryPrefill, PageId, ProgramOption} from '../types';
import {fetchLiveCourses} from '../services/apiService';
import {AcademyDataGrid} from '../components/AcademyDataGrid';
import {AnimatedCard, AnimatedHeading} from '../components/MotionPrimitives';
import {SafeImage} from '../components/SafeImage';

interface CoursesPageProps {
  initialCourse?: CourseOption;
  onNavigate: (page: PageId, prefill?: EnquiryPrefill) => void;
}

type FilterValue = 'ALL' | CourseOption;

interface CourseMatrixRow {
  course: CourseOption;
  track: ProgramOption;
  subjects: string;
  targetGroup: string;
  focus: string;
  location: string;
}

const COURSE_MATRIX_ROWS: CourseMatrixRow[] = [
  {
    course: 'NEET',
    track: 'Long-Term',
    subjects: 'Physics · Chemistry · Biology',
    targetGroup: 'Class 11, Class 12 & Repeaters',
    focus: 'NCERT line-by-line mastery, conceptual depth & full-length mock tests',
    location: 'Chitradurga, Karnataka',
  },
  {
    course: 'NEET',
    track: 'Crash Course',
    subjects: 'Physics · Chemistry · Biology',
    targetGroup: 'Final-Stretch Medical Aspirants',
    focus: 'High-weightage revision, rapid MCQ solving & time management',
    location: 'Chitradurga, Karnataka',
  },
  {
    course: 'JEE',
    track: 'Long-Term',
    subjects: 'Physics · Chemistry · Mathematics',
    targetGroup: 'Class 11, Class 12 & Repeaters',
    focus: 'Multi-concept problem solving, derivations & analytical speed',
    location: 'Chitradurga, Karnataka',
  },
  {
    course: 'JEE',
    track: 'Crash Course',
    subjects: 'Physics · Chemistry · Mathematics',
    targetGroup: 'Final-Stretch Engineering Aspirants',
    focus: 'Formula consolidation, previous-year pattern drills & mock practice',
    location: 'Chitradurga, Karnataka',
  },
  {
    course: 'KCET',
    track: 'Long-Term',
    subjects: 'Physics · Chemistry · Mathematics / Biology',
    targetGroup: '1st PUC & 2nd PUC Students',
    focus: 'Board + KCET alignment, accuracy drills & structured OMR practice',
    location: 'Chitradurga, Karnataka',
  },
  {
    course: 'KCET',
    track: 'Crash Course',
    subjects: 'Physics · Chemistry · Mathematics / Biology',
    targetGroup: '2nd PUC Board Completers',
    focus: 'Intensive objective practice, quick concept recall & speed tests',
    location: 'Chitradurga, Karnataka',
  },
];

export function CoursesPage({initialCourse, onNavigate}: CoursesPageProps) {
  const [coursesList, setCoursesList] = useState<CourseDetail[]>(COURSES);
  const [selectedFilter, setSelectedFilter] = useState<FilterValue>(
    initialCourse || 'ALL',
  );

  useEffect(() => {
    fetchLiveCourses().then((data) => {
      if (Array.isArray(data)) setCoursesList(data);
    });
  }, []);

  useEffect(() => {
    if (initialCourse) {
      setSelectedFilter(initialCourse);
    }
  }, [initialCourse]);

  const visibleCourses =
    selectedFilter === 'ALL'
      ? coursesList
      : coursesList.filter((course) => course.id === selectedFilter);

  const visibleMatrixRows =
    selectedFilter === 'ALL'
      ? COURSE_MATRIX_ROWS
      : COURSE_MATRIX_ROWS.filter((row) => row.course === selectedFilter);

  const matrixColumns = useMemo<ColDef<CourseMatrixRow>[]>(
    () => [
      {
        field: 'course',
        headerName: 'Exam',
        maxWidth: 115,
        cellClass: 'font-display font-extrabold',
      },
      {
        field: 'track',
        headerName: 'Program Track',
        maxWidth: 155,
      },
      {
        field: 'subjects',
        headerName: 'Subjects Covered',
        minWidth: 210,
      },
      {
        field: 'targetGroup',
        headerName: 'Ideal For',
        minWidth: 180,
      },
      {
        field: 'focus',
        headerName: 'Academic Focus',
        minWidth: 250,
        flex: 1.5,
      },
      {
        headerName: 'Course Fee',
        field: 'track',
        maxWidth: 135,
        cellClass: 'font-mono font-extrabold text-amber-800 dark:text-amber-300',
        valueGetter: (params) => {
          const row = params.data;
          if (!row) return '';
          const matched = coursesList.find((c) => c.id === row.course);
          if (!matched) return '';
          const fee = row.track === 'Crash Course' ? matched.feeCrash : matched.feeLongTerm;
          return formatINR(fee);
        },
      },
      {
        headerName: 'Admission',
        field: 'course',
        sortable: false,
        filter: false,
        maxWidth: 150,
        cellRenderer: (params: ICellRendererParams<CourseMatrixRow>) => {
          const row = params.data;
          if (!row) return null;
          return (
            <button
              type="button"
              onClick={() =>
                onNavigate('admission', {course: row.course, program: row.track})
              }
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#D41922] hover:brightness-110 transition-all whitespace-nowrap"
            >
              Apply Now
            </button>
          );
        },
      },
    ],
    [coursesList, onNavigate],
  );

  return (
    <div className="bg-white dark:bg-[#090D16] transition-colors duration-200">
      {/* Header & Interactive Filter */}
      <section className="border-b border-slate-100 dark:border-slate-800 bg-gradient-to-b from-amber-50/40 via-sky-50/25 to-white dark:from-[#12192B] dark:via-[#0D1322] dark:to-[#090D16] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#D41922] dark:text-amber-400">
                Competitive Examination Coaching
                <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                  ·
                </span>
                Long-Term &amp; Crash Batches
              </p>
              <AnimatedHeading
                as="h1"
                immediate
                withAccentBar
                className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141B29] dark:text-white tracking-tight"
              >
                Courses &amp; Academic Tracks
              </AnimatedHeading>
              <motion.p
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
                className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
              >
                Structured subject-wise preparation for NEET, JEE, and KCET with Long-Term and
                Crash Course batches in Chitradurga, Karnataka.
              </motion.p>
            </div>

            {/* Interactive Filter Buttons */}
            <div
              role="group"
              aria-label="Filter courses by entrance exam"
              className="inline-flex max-w-full overflow-x-auto no-scrollbar items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 self-start lg:self-auto shrink-0"
            >
              {(['ALL', 'NEET', 'JEE', 'KCET'] as const).map((tab) => {
                const isActive = selectedFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedFilter(tab)}
                    className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white dark:bg-slate-900 text-[#141B29] dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-[#141B29] dark:hover:text-white'
                    }`}
                  >
                    {tab === 'ALL' ? 'All Courses' : tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Course Showcase Cards (No Public Fees) */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {visibleCourses.map((course, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <AnimatedCard key={course.id} index={idx}>
                <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-200">
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div
                      className={`lg:col-span-5 bg-slate-100 dark:bg-slate-900 min-h-[260px] ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <SafeImage
                        src={course.image}
                        alt={course.imageAlt}
                        className="w-full h-full lg:h-full object-cover"
                      />
                    </div>

                    <div
                      className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className={`text-xs font-semibold tracking-wide ${course.accentText}`}>
                            {course.number}
                            <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                              /
                            </span>
                            {course.subjects.join(' · ')}
                          </p>
                          <span className="inline-flex items-center px-3 py-1 rounded-full border border-amber-300/90 dark:border-amber-700/80 bg-amber-50 dark:bg-amber-950/50 text-xs font-mono font-extrabold text-amber-900 dark:text-amber-300 tabular-nums">
                            {formatINR(Math.min(course.feeCrash, course.feeLongTerm))} –{' '}
                            {formatINR(Math.max(course.feeCrash, course.feeLongTerm))}
                          </span>
                        </div>

                        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#141B29] dark:text-white">
                          {course.title} — {course.subtitle}
                        </h2>

                        <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                          {course.description}
                        </p>

                        <div className="mt-5 rounded-xl border border-amber-200/90 dark:border-amber-800/70 bg-amber-50/60 dark:bg-amber-950/25 p-4 space-y-3">
                          <div className="grid grid-cols-3 gap-3 pb-3 border-b border-amber-200/80 dark:border-amber-800/60">
                            <div>
                              <p className="text-[11px] font-semibold text-amber-900/75 dark:text-amber-300/80">
                                Crash Course
                              </p>
                              <p className="mt-0.5 font-mono text-sm sm:text-base font-extrabold text-[#141B29] dark:text-white tabular-nums">
                                {formatINR(course.feeCrash)}
                              </p>
                            </div>
                            <div>
                              <p className="text-[11px] font-semibold text-amber-900/75 dark:text-amber-300/80">
                                Long-Term
                              </p>
                              <p className="mt-0.5 font-mono text-sm sm:text-base font-extrabold text-[#141B29] dark:text-white tabular-nums">
                                {formatINR(course.feeLongTerm)}
                              </p>
                            </div>
                            <div>
                              <p className="text-[11px] font-semibold text-amber-900/75 dark:text-amber-300/80">
                                Seat Deposit
                              </p>
                              <p className="mt-0.5 font-mono text-sm sm:text-base font-extrabold text-amber-900 dark:text-amber-300 tabular-nums">
                                {formatINR(course.registrationFee)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-2.5">
                            <BookOpen
                              className={`w-4 h-4 mt-0.5 shrink-0 ${course.accentText}`}
                              aria-hidden="true"
                            />
                            <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                              <span className="font-semibold text-[#141B29] dark:text-white">
                                Included Resources:
                              </span>{' '}
                              {course.feeIncludes.join(' · ')}.
                            </div>
                          </div>
                        </div>

                        <div className="mt-6">
                          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                            Key Learning Highlights
                          </h3>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {course.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-2.5 text-sm text-[#141B29] dark:text-slate-200"
                              >
                                <CheckCircle2
                                  className={`w-4 h-4 mt-0.5 shrink-0 ${course.accentText}`}
                                  aria-hidden="true"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Course Action Buttons */}
                      <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                        <div className="grid grid-cols-2 sm:flex sm:items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate('programs', {course: course.id, program: 'Long-Term'})
                            }
                            className="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#141B29] dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-center whitespace-nowrap"
                          >
                            Long-Term
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onNavigate('programs', {course: course.id, program: 'Crash Course'})
                            }
                            className="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#141B29] dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:border-[#D41922] dark:hover:border-amber-400 hover:text-[#D41922] dark:hover:text-amber-400 transition-colors text-center whitespace-nowrap"
                          >
                            Crash Course
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onNavigate('contact', {course: course.id})}
                          className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#0284C7] dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-slate-800 transition-colors text-center whitespace-nowrap"
                        >
                          Enquire Now
                        </button>

                        <button
                          type="button"
                          onClick={() => onNavigate('admission', {course: course.id})}
                          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r ${course.accentGradient} hover:brightness-110 transition-all whitespace-nowrap sm:ml-auto`}
                        >
                          <span>Apply for Admission</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </AnimatedCard>
            );
          })}

          {/* Interactive AG Grid Batch & Syllabus Matrix */}
          <AnimatedCard index={3} hoverLift={false} className="pt-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 shadow-2xs space-y-5">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#0284C7] dark:text-sky-400">
                  Interactive Batch Explorer
                </p>
                <AnimatedHeading
                  as="h2"
                  withAccentBar
                  className="mt-1.5 font-display text-2xl font-extrabold text-[#141B29] dark:text-white"
                >
                  NEET, JEE &amp; KCET Batch Matrix
                </AnimatedHeading>
              </div>

              <AcademyDataGrid
                rowData={visibleMatrixRows}
                columnDefs={matrixColumns}
                searchPlaceholder="Filter by exam, subject, or academic focus..."
                ariaLabel="Vision Academy NEET JEE KCET Batch Matrix"
              />
            </div>
          </AnimatedCard>
        </div>
      </section>
    </div>
  );
}
