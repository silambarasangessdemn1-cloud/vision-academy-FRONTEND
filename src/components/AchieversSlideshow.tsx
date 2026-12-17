import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {ACHIEVERS_SLIDESHOW} from '../data/academyData';
import {CourseOption} from '../types';
import {SafeImage} from './SafeImage';

interface AchieversSlideshowProps {
  onViewAllResults?: () => void;
  embedded?: boolean;
}

type ExamFilter = 'ALL' | CourseOption;

const EXAM_TABS: {id: ExamFilter; label: string}[] = [
  {id: 'ALL', label: 'All Results'},
  {id: 'NEET', label: 'NEET'},
  {id: 'JEE', label: 'JEE'},
  {id: 'KCET', label: 'KCET'},
];

export function AchieversSlideshow({
  onViewAllResults,
  embedded = false,
}: AchieversSlideshowProps = {}) {
  const [selectedExam, setSelectedExam] = useState<ExamFilter>('ALL');

  const filteredAchievers =
    selectedExam === 'ALL'
      ? ACHIEVERS_SLIDESHOW
      : ACHIEVERS_SLIDESHOW.filter((item) => item.exam === selectedExam);

  const content = (
    <>
        {/* Section Header + Exam Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E] dark:text-red-400">
              Student Results
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Our Achievers &amp; Examination Ranks
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Verified student performances across NEET, JEE, and KCET batches in Chitradurga.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <div
              role="tablist"
              aria-label="Filter results by examination"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            >
              {EXAM_TABS.map((tab) => {
                const isActive = selectedExam === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedExam(tab.id)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A]'
                        : 'text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {onViewAllResults && (
              <button
                type="button"
                onClick={onViewAllResults}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E1E] dark:text-red-400 hover:underline whitespace-nowrap"
              >
                <span>View All Results</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Results Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredAchievers.map((achiever) => (
            <article
              key={achiever.id}
              className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden shadow-2xs hover:shadow-sm transition-shadow"
            >
              {/* Student Portrait */}
              <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-900 overflow-hidden border-b border-slate-100 dark:border-slate-800">
                <SafeImage
                  src={achiever.image}
                  alt={achiever.imageAlt}
                  className="w-full h-full object-cover object-top"
                  fallbackTitle={achiever.name}
                />
              </div>

              {/* Result Details */}
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={`font-bold uppercase tracking-wide ${achiever.accentText}`}>
                      {achiever.exam}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 font-medium">
                      {achiever.programTrack}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                    {achiever.name}
                  </h3>

                  {/* Score & Rank Box */}
                  <div className="mt-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 px-3.5 py-2.5">
                    <p className="font-mono text-base font-extrabold text-[#0F172A] dark:text-white tabular-nums">
                      {achiever.result}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                      {achiever.rank}
                    </p>
                  </div>
                </div>

                <p className="mt-3.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {achiever.achievement}
                </p>
              </div>
            </article>
          ))}
        </div>
    </>
  );

  if (embedded) {
    return (
      <div
        aria-label="Vision Academy Student Results"
        className="my-12 py-12 border-y border-slate-200/80 dark:border-slate-800/80"
      >
        {content}
      </div>
    );
  }

  return (
    <section
      aria-label="Vision Academy Student Results"
      className="py-16 lg:py-20 bg-slate-50 dark:bg-[#0D1322] border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{content}</div>
    </section>
  );
}
