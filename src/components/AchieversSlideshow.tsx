import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Award, ChevronLeft, ChevronRight, Pause, Play} from 'lucide-react';
import {ACHIEVERS_SLIDESHOW} from '../data/academyData';
import {AnimatedHeading} from './MotionPrimitives';
import {SafeImage} from './SafeImage';

export function AchieversSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = ACHIEVERS_SLIDESHOW.length;
  const activeSlide = ACHIEVERS_SLIDESHOW[currentIndex];

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      aria-label="Vision Academy Achievers"
      className="py-16 lg:py-20 bg-slate-50/75 dark:bg-[#0D1322] border-t border-slate-100 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#D41922] dark:text-red-400">
              Pride of Vision Academy · Chitradurga
            </p>
            <AnimatedHeading
              as="h2"
              withAccentBar
              className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#141B29] dark:text-white tracking-tight"
            >
              Our Achievers &amp; Examination Ranks
            </AnimatedHeading>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              className="inline-flex items-center gap-1.5 px-3.5 h-11 rounded-xl text-xs font-semibold text-[#141B29] dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#D41922] dark:hover:border-amber-400 transition-colors"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous achiever"
              className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#141B29] dark:text-slate-200 hover:border-[#D41922] dark:hover:border-amber-400 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next achiever"
              className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#141B29] dark:text-slate-200 hover:border-[#D41922] dark:hover:border-amber-400 flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Interactive Slideshow Card */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden shadow-sm"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{opacity: 0, x: 16}}
              animate={{opacity: 1, x: 0}}
              exit={{opacity: 0, x: -16}}
              transition={{duration: 0.32, ease: [0.16, 1, 0.3, 1]}}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Achiever Photograph */}
              <div className="lg:col-span-5 bg-slate-100 dark:bg-slate-900 aspect-[4/3] lg:aspect-auto lg:min-h-[390px] relative overflow-hidden">
                <SafeImage
                  src={activeSlide.image}
                  alt={activeSlide.imageAlt}
                  className="w-full h-full object-cover object-top"
                  fallbackTitle={activeSlide.name}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent lg:hidden"
                />
              </div>

              {/* Achiever Result Details */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <p className={`text-xs font-semibold tracking-wide ${activeSlide.accentText}`}>
                    {activeSlide.exam} Examination
                    <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                      ·
                    </span>
                    {activeSlide.programTrack} Track
                  </p>

                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#141B29] dark:text-white">
                    {activeSlide.name}
                  </h3>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div
                      className={`rounded-xl border ${activeSlide.accentBorder} bg-slate-50/80 dark:bg-slate-900/70 p-4`}
                    >
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Examination Result
                      </p>
                      <p className="mt-1 font-mono text-xl sm:text-2xl font-extrabold text-[#141B29] dark:text-white tabular-nums">
                        {activeSlide.result}
                      </p>
                    </div>

                    <div
                      className={`rounded-xl border ${activeSlide.accentBorder} bg-slate-50/80 dark:bg-slate-900/70 p-4`}
                    >
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Rank &amp; Recognition
                      </p>
                      <p className={`mt-1 font-display text-lg font-bold ${activeSlide.accentText}`}>
                        {activeSlide.rank}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-start gap-3">
                    <Award
                      className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      {activeSlide.achievement}
                    </p>
                  </div>
                </div>

                {/* Slide Selector Strip */}
                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {ACHIEVERS_SLIDESHOW.map((slide, idx) => {
                      const isCurrent = idx === currentIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setCurrentIndex(idx)}
                          aria-label={`View achiever ${slide.name}`}
                          aria-current={isCurrent ? 'true' : undefined}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                            isCurrent
                              ? 'bg-[#D41922] text-white shadow-2xs'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                          }`}
                        >
                          {slide.name.split(' ')[0]} · {slide.exam}
                        </button>
                      );
                    })}
                  </div>

                  <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                    0{currentIndex + 1} / 0{total}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
