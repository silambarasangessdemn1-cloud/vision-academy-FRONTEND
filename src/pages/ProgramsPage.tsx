import {useEffect, useMemo, useState} from 'react';
import {motion} from 'motion/react';
import type {ColDef} from 'ag-grid-community';
import {ArrowRight, CheckCircle2, Clock, Zap} from 'lucide-react';
import {COURSES, formatINR, PROGRAM_DETAILS} from '../data/academyData';
import {CourseOption, EnquiryPrefill, PageId, ProgramOption} from '../types';
import {AcademyDataGrid} from '../components/AcademyDataGrid';
import {AnimatedCard, AnimatedHeading} from '../components/MotionPrimitives';
import {fetchLivePrograms, LiveProgramItem} from '../services/apiService';

interface ProgramsPageProps {
  initialCourse?: CourseOption;
  initialProgram?: ProgramOption;
  onNavigate: (page: PageId, prefill?: EnquiryPrefill) => void;
}

interface ComparisonRow {
  aspect: string;
  longTerm: string;
  crash: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    aspect: 'Preparation Pace',
    longTerm: 'Extended preparation schedule',
    crash: 'Intensive examination preparation',
  },
  {
    aspect: 'Curriculum Depth',
    longTerm: 'Systematic subject-wise learning',
    crash: 'Important topic revision',
  },
  {
    aspect: 'Core Approach',
    longTerm: 'Concept development from fundamentals',
    crash: 'Quick concept revision',
  },
  {
    aspect: 'Practice Structure',
    longTerm: 'Regular practice and revision',
    crash: 'Practice-oriented learning',
  },
  {
    aspect: 'Faculty Mentoring',
    longTerm: 'Continuous doubt-clearing & progress reviews',
    crash: 'Targeted exam readiness & speed drills',
  },
  {
    aspect: 'Admission & Fee Range',
    longTerm: '₹32,000 – ₹48,000 (Seat Deposit: ₹2,000)',
    crash: '₹12,000 – ₹16,000 (Seat Deposit: ₹2,000)',
  },
];

export function ProgramsPage({
  initialCourse,
  initialProgram,
  onNavigate,
}: ProgramsPageProps) {
  const [highlightedProgram, setHighlightedProgram] = useState<ProgramOption | 'BOTH'>(
    initialProgram || 'BOTH',
  );
  const [programsList, setProgramsList] = useState<LiveProgramItem[]>([
    {
      code: 'Long-Term',
      title: PROGRAM_DETAILS.longTerm.title,
      subtitle: PROGRAM_DETAILS.longTerm.subtitle,
      summary: PROGRAM_DETAILS.longTerm.summary,
      points: PROGRAM_DETAILS.longTerm.points,
      isPublished: true,
    },
    {
      code: 'Crash Course',
      title: PROGRAM_DETAILS.crashCourse.title,
      subtitle: PROGRAM_DETAILS.crashCourse.subtitle,
      summary: PROGRAM_DETAILS.crashCourse.summary,
      points: PROGRAM_DETAILS.crashCourse.points,
      isPublished: true,
    },
  ]);

  useEffect(() => {
    fetchLivePrograms().then((data) => {
      if (Array.isArray(data)) {
        setProgramsList(data);
      }
    });
  }, []);

  useEffect(() => {
    if (initialProgram) {
      setHighlightedProgram(initialProgram);
    }
  }, [initialProgram]);

  const visiblePrograms = useMemo(() => {
    if (highlightedProgram === 'BOTH') return programsList;
    return programsList.filter(
      (p) =>
        p.code.toLowerCase() === highlightedProgram.toLowerCase() ||
        p.title.toLowerCase().includes(highlightedProgram.toLowerCase()),
    );
  }, [highlightedProgram, programsList]);

  const comparisonColumns = useMemo<ColDef<ComparisonRow>[]>(
    () => [
      {
        field: 'aspect',
        headerName: 'Program Dimension',
        maxWidth: 240,
        cellClass: 'font-semibold',
      },
      {
        field: 'longTerm',
        headerName: 'Long-Term Program',
        minWidth: 260,
      },
      {
        field: 'crash',
        headerName: 'Crash Course',
        minWidth: 260,
      },
    ],
    [],
  );

  return (
    <div className="bg-white dark:bg-[#090D16] transition-colors duration-200">
      {/* Header */}
      <section className="border-b border-slate-100 dark:border-slate-800 bg-gradient-to-b from-amber-50/40 via-sky-50/25 to-white dark:from-[#12192B] dark:via-[#0D1322] dark:to-[#090D16] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#D41922] dark:text-amber-400">
                Two Flexible Coaching Formats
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
                Long-Term &amp; Crash Course Programs
              </AnimatedHeading>
              <motion.p
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
                className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
              >
                Choose the preparation track that aligns with your academic timeline — from
                foundation-first Long-Term coaching to intensive Crash Course revision.
              </motion.p>
            </div>

            <div
              role="group"
              aria-label="Highlight program view"
              className="inline-flex max-w-full overflow-x-auto no-scrollbar items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 self-start lg:self-auto shrink-0"
            >
              {(
                [
                  {id: 'BOTH', label: 'Compare Both'},
                  {id: 'Long-Term', label: 'Long-Term'},
                  {id: 'Crash Course', label: 'Crash Course'},
                ] as const
              ).map((item) => {
                const isActive = highlightedProgram === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setHighlightedProgram(item.id)}
                    className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white dark:bg-slate-900 text-[#141B29] dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-[#141B29] dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Program Cards (Fetched from MongoDB) */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {visiblePrograms.map((program, idx) => {
              const isCrash = program.code.toLowerCase().includes('crash') || program.title.toLowerCase().includes('crash');
              const isSingle = visiblePrograms.length === 1;

              return (
                <AnimatedCard
                  key={program._id || program.code || idx}
                  index={idx}
                  className={`flex ${isSingle ? 'lg:col-span-2 max-w-3xl mx-auto w-full' : ''}`}
                >
                  <div
                    className={`w-full rounded-2xl border p-7 sm:p-9 flex flex-col justify-between transition-all ${
                      isCrash
                        ? 'border-[#F59E0B]/60 bg-amber-50/20 dark:bg-amber-950/20 shadow-2xs'
                        : 'border-[#0284C7]/60 bg-sky-50/20 dark:bg-sky-950/25 shadow-2xs'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-xl text-white flex items-center justify-center shrink-0 ${
                            isCrash
                              ? 'bg-gradient-to-br from-[#D97706] to-[#F59E0B]'
                              : 'bg-gradient-to-br from-[#0284C7] to-[#0EA5E9]'
                          }`}
                        >
                          {isCrash ? (
                            <Zap className="w-5 h-5" aria-hidden="true" />
                          ) : (
                            <Clock className="w-5 h-5" aria-hidden="true" />
                          )}
                        </div>
                        <div>
                          <p
                            className={`text-xs font-semibold ${
                              isCrash ? 'text-[#D97706] dark:text-amber-400' : 'text-[#0284C7] dark:text-sky-400'
                            }`}
                          >
                            {program.subtitle}
                          </p>
                          <h2 className="font-display text-2xl font-extrabold text-[#141B29] dark:text-white">
                            {program.title}
                          </h2>
                        </div>
                      </div>

                      <p className="mt-5 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                        {program.summary}
                      </p>

                      <div className="mt-5 grid grid-cols-3 gap-2.5">
                        {COURSES.map((c) => {
                          const trackFee = isCrash ? c.feeCrash : c.feeLongTerm;
                          return (
                            <div
                              key={c.id}
                              className="rounded-xl border border-amber-200/90 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 p-3"
                            >
                              <p className={`text-xs font-bold ${c.accentText}`}>{c.title}</p>
                              <p className="mt-1 font-mono text-sm font-extrabold text-[#141B29] dark:text-white tabular-nums">
                                {formatINR(trackFee)}
                              </p>
                              <p className="mt-0.5 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                                {program.code}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      {Array.isArray(program.points) && program.points.length > 0 && (
                        <ul className="mt-6 space-y-3.5">
                          {program.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-3 text-sm sm:text-base text-[#141B29] dark:text-slate-200"
                            >
                              <CheckCircle2
                                className={`w-5 h-5 mt-0.5 shrink-0 ${
                                  isCrash ? 'text-[#D97706] dark:text-amber-400' : 'text-[#0284C7] dark:text-sky-400'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('admission', {
                            course: initialCourse,
                            program: (program.code as ProgramOption) || 'Long-Term',
                          })
                        }
                        className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all whitespace-nowrap ${
                          isCrash
                            ? 'bg-gradient-to-r from-[#D97706] to-[#F59E0B] hover:brightness-105'
                            : 'bg-gradient-to-r from-[#0284C7] to-[#0EA5E9] hover:brightness-110'
                        }`}
                      >
                        <span>Apply for {program.code}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('contact', {
                            course: initialCourse,
                            program: (program.code as ProgramOption) || 'Long-Term',
                          })
                        }
                        className={`px-5 py-3 rounded-xl text-sm font-semibold text-[#141B29] dark:text-slate-100 border border-slate-300 dark:border-slate-700 transition-colors whitespace-nowrap ${
                          isCrash
                            ? 'hover:border-[#D97706] dark:hover:border-amber-400 hover:text-[#D97706] dark:hover:text-amber-400'
                            : 'hover:border-[#0284C7] dark:hover:border-sky-400 hover:text-[#0284C7] dark:hover:text-sky-400'
                        }`}
                      >
                        Enquire Now
                      </button>
                    </div>
                  </div>
                </AnimatedCard>
              );
            })}
          </div>

          {/* Interactive AG Grid Program Comparison Matrix */}
          <AnimatedCard index={2} hoverLift={false} className="mt-14">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 shadow-2xs space-y-5">
              <div>
                <AnimatedHeading
                  as="h2"
                  withAccentBar
                  className="font-display text-xl sm:text-2xl font-extrabold text-[#141B29] dark:text-white"
                >
                  Program Structure Comparison
                </AnimatedHeading>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Both programs cover NEET, JEE, and KCET streams with experienced faculty guidance.
                </p>
              </div>

              <AcademyDataGrid
                rowData={COMPARISON_ROWS}
                columnDefs={comparisonColumns}
                searchPlaceholder="Search program dimensions..."
                ariaLabel="Program Structure Comparison Grid"
              />
            </div>
          </AnimatedCard>
        </div>
      </section>
    </div>
  );
}
