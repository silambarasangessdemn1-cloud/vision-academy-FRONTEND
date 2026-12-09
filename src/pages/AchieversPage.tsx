import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Award, ChevronRight, Home, Trophy } from 'lucide-react';
import { ACADEMY_INFO, ACHIEVERS_SLIDESHOW } from '../data/academyData';
import { CourseOption, EnquiryPrefill, PageId, ProgramOption } from '../types';
import { SafeImage } from '../components/SafeImage';

interface AchieversPageProps {
  onNavigate: (page: PageId, prefill?: EnquiryPrefill) => void;
}

type ExamFilter = 'ALL' | CourseOption;
type TrackFilter = 'ALL' | ProgramOption;

const EXAM_TABS: { id: ExamFilter; label: string }[] = [
  { id: 'ALL', label: 'All Results' },
  { id: 'NEET', label: 'NEET' },
  { id: 'JEE', label: 'JEE' },
  { id: 'KCET', label: 'KCET' },
];

const TRACK_FILTERS: { id: TrackFilter; label: string }[] = [
  { id: 'ALL', label: 'All Tracks' },
  { id: 'Long-Term', label: 'Long-Term' },
  { id: 'Crash Course', label: 'Crash Course' },
];

export function AchieversPage({ onNavigate }: AchieversPageProps) {
  const [selectedExam, setSelectedExam] = useState<ExamFilter>('ALL');
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('ALL');
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = ACHIEVERS_SLIDESHOW.length;

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % totalSlides);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const prevIndex = (activeSlideIndex - 1 + totalSlides) % totalSlides;
  const nextIndex = (activeSlideIndex + 1) % totalSlides;

  const prevAchiever = ACHIEVERS_SLIDESHOW[prevIndex];
  const centerAchiever = ACHIEVERS_SLIDESHOW[activeSlideIndex];
  const nextAchiever = ACHIEVERS_SLIDESHOW[nextIndex];

  const filteredAchievers = ACHIEVERS_SLIDESHOW.filter((item) => {
    const matchesExam = selectedExam === 'ALL' || item.exam === selectedExam;
    const matchesTrack = selectedTrack === 'ALL' || item.programTrack === selectedTrack;
    return matchesExam && matchesTrack;
  });

  return (
    <div className="bg-white dark:bg-[#090D16] transition-colors duration-200">
      {/* Aakash-Inspired Auto-Scrolling Top Performers Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800 bg-gradient-to-b from-sky-50/45 via-white to-slate-50/40 dark:from-[#0E1729] dark:via-[#0B1220] dark:to-[#090D16] py-10 lg:py-14">
        {/* Subtle Hexagonal Background Pattern */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.06] dark:opacity-[0.05] text-sky-600"
        >
          <defs>
            <pattern id="achievers-hex-grid" width="84" height="96" patternUnits="userSpaceOnUse">
              <polygon
                points="42,2 82,24 82,72 42,94 2,72 2,24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#achievers-hex-grid)" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-8">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center text-sky-600 dark:text-sky-400 hover:text-sky-700 transition-colors"
              aria-label="Home"
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="font-medium text-slate-700 dark:text-slate-300">Result Listing</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Heading */}
            <div className="lg:col-span-5 space-y-4">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-[1.15]">
                Top performers
                <span className="block mt-1">
                  in <span className="text-[#0284C7] dark:text-sky-400">NEET · JEE · KCET</span>
                </span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-md">
                Year after year, Vision Academy students in {ACADEMY_INFO.locationDisplay} set new
                benchmarks of success.
              </p>
            </div>

            {/* Right Auto-Scrolling 3-Card Podium */}
            <div
              className="lg:col-span-7 flex flex-col items-center"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="relative w-full max-w-2xl flex items-center justify-center py-4">
                {/* Subtle Trophy Backdrop */}
                <Trophy
                  aria-hidden="true"
                  className="pointer-events-none absolute w-48 h-48 text-sky-500/[0.08] dark:text-sky-400/[0.08]"
                />

                <div className="relative z-10 w-full flex items-center justify-center gap-3 sm:gap-5">
                  {/* Left Preview Card */}
                  <button
                    type="button"
                    onClick={() => setActiveSlideIndex(prevIndex)}
                    className="hidden sm:flex flex-col items-center w-36 md:w-44 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-[#111827]/90 p-3 shadow-xs hover:shadow-md transition-all opacity-80 hover:opacity-100 shrink-0"
                    aria-label={`View ${prevAchiever.name}`}
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                      <SafeImage
                        src={prevAchiever.image}
                        alt={prevAchiever.imageAlt}
                        className="w-full h-full object-cover object-top"
                        fallbackTitle={prevAchiever.name}
                      />
                    </div>
                    <p className="mt-2.5 text-xs font-bold text-[#0284C7] dark:text-sky-400">
                      {prevAchiever.exam}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-slate-700 dark:text-slate-200 truncate w-full text-center">
                      {prevAchiever.name}
                    </p>
                  </button>

                  {/* Center Featured Auto-Scrolling Card */}
                  <div className="w-full max-w-[270px] sm:max-w-[290px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={centerAchiever.id}
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] p-5 shadow-lg text-center"
                      >
                        <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
                          <SafeImage
                            src={centerAchiever.image}
                            alt={centerAchiever.imageAlt}
                            className="w-full h-full object-cover object-top"
                            fallbackTitle={centerAchiever.name}
                          />
                        </div>

                        <p className="mt-4 font-display text-xl font-extrabold text-[#0284C7] dark:text-sky-400 leading-snug">
                          {centerAchiever.result}
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-[#0F172A] dark:text-white">
                          {centerAchiever.name}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                          {centerAchiever.exam} · {centerAchiever.programTrack}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Right Preview Card */}
                  <button
                    type="button"
                    onClick={() => setActiveSlideIndex(nextIndex)}
                    className="hidden sm:flex flex-col items-center w-36 md:w-44 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-[#111827]/90 p-3 shadow-xs hover:shadow-md transition-all opacity-80 hover:opacity-100 shrink-0"
                    aria-label={`View ${nextAchiever.name}`}
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                      <SafeImage
                        src={nextAchiever.image}
                        alt={nextAchiever.imageAlt}
                        className="w-full h-full object-cover object-top"
                        fallbackTitle={nextAchiever.name}
                      />
                    </div>
                    <p className="mt-2.5 text-xs font-bold text-[#0284C7] dark:text-sky-400">
                      {nextAchiever.exam}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-slate-700 dark:text-slate-200 truncate w-full text-center">
                      {nextAchiever.name}
                    </p>
                  </button>
                </div>
              </div>

              {/* Slide Progress Indicators */}
              <div className="mt-3 flex items-center justify-center gap-2">
                {ACHIEVERS_SLIDESHOW.map((slide, idx) => {
                  const isActive = idx === activeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      aria-label={`Show ${slide.name}`}
                      className={`h-1 rounded-full transition-all duration-300 ${isActive
                        ? 'w-6 bg-[#0F172A] dark:bg-white'
                        : 'w-3 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                        }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Summary Strip */}
          <div className="mt-10 pt-6 border-t border-slate-200/70 dark:border-slate-800/80 text-center">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              Vision Academy Chitradurga Toppers
            </p>
            <div className="mt-3 flex items-center justify-center gap-12 sm:gap-16">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0284C7] dark:text-sky-400">
                  15+
                </p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Years Legacy
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0284C7] dark:text-sky-400">
                  3
                </p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  NEET · JEE · KCET
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Results Listing Grid */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter achievers by examination"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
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
                      className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${isActive
                        ? 'bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A]'
                        : 'text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white'
                        }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label="Filter achievers by program track"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                {TRACK_FILTERS.map((track) => {
                  const isActive = selectedTrack === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setSelectedTrack(track.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${isActive
                        ? 'bg-white dark:bg-slate-800 text-[#0F172A] dark:text-white font-semibold shadow-2xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                        }`}
                    >
                      {track.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onNavigate('courses', selectedExam !== 'ALL' ? { course: selectedExam } : undefined)
              }
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E1E] dark:text-red-400 hover:underline self-start md:self-auto whitespace-nowrap"
            >
              <span>Explore Courses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {filteredAchievers.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111827] p-10 text-center">
              <Award className="w-8 h-8 mx-auto text-slate-400" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-[#0F172A] dark:text-white">
                No results match the selected filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedExam('ALL');
                  setSelectedTrack('ALL');
                }}
                className="mt-3 text-xs font-semibold text-[#C81E1E] dark:text-red-400 hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredAchievers.map((achiever) => (
                <article
                  key={achiever.id}
                  className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden shadow-2xs hover:shadow-sm transition-shadow"
                >
                  <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-900 overflow-hidden border-b border-slate-100 dark:border-slate-800">
                    <SafeImage
                      src={achiever.image}
                      alt={achiever.imageAlt}
                      className="w-full h-full object-cover object-top"
                      fallbackTitle={achiever.name}
                    />
                  </div>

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

                      <h2 className="mt-2 font-display text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                        {achiever.name}
                      </h2>

                      <div className="mt-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 px-3.5 py-2.5">
                        <p className="font-mono text-base font-extrabold text-[#0F172A] dark:text-white tabular-nums">
                          {achiever.result}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                          {achiever.rank}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {achiever.achievement}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
