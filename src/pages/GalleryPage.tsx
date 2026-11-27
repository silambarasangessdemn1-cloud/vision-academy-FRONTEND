import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import {GALLERY_ITEMS} from '../data/academyData';
import {GalleryItem} from '../types';
import {fetchLiveGallery} from '../services/apiService';
import {AnimatedCard, AnimatedHeading} from '../components/MotionPrimitives';
import {SafeImage} from '../components/SafeImage';

type GalleryCategory = 'All' | GalleryItem['category'];

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Classrooms',
  'Faculty & Mentoring',
  'Student Activities',
  'Academic Sessions',
];

export function GalleryPage() {
  const [itemsList, setItemsList] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    fetchLiveGallery(selectedCategory).then((data) => {
      if (Array.isArray(data)) setItemsList(data);
    });
  }, [selectedCategory]);

  const filteredItems =
    selectedCategory === 'All'
      ? itemsList
      : itemsList.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filteredItems.length]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null;

  return (
    <div className="bg-white dark:bg-[#090D16] transition-colors duration-200">
      {/* Header */}
      <section className="border-b border-slate-100 dark:border-slate-800 bg-gradient-to-b from-amber-50/35 via-sky-50/25 to-white dark:from-[#12192B] dark:via-[#0D1322] dark:to-[#090D16] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#D41922] dark:text-amber-400">
                Campus &amp; Learning Environment · Chitradurga, Karnataka
              </p>
              <AnimatedHeading
                as="h1"
                immediate
                withAccentBar
                className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141B29] dark:text-white tracking-tight"
              >
                Vision Academy Gallery
              </AnimatedHeading>
              <motion.p
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
                className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
              >
                Explore our classrooms, faculty teaching sessions, doubt-clearing tables, and
                focused competitive exam preparation atmosphere.
              </motion.p>
            </div>

            {/* Category Filter Buttons */}
            <div
              role="group"
              aria-label="Filter gallery photographs"
              className="inline-flex max-w-full overflow-x-auto no-scrollbar items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 self-start lg:self-auto shrink-0"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category);
                      setActiveIndex(null);
                    }}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white dark:bg-slate-900 text-[#141B29] dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-[#141B29] dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Masonry Editorial Grid */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item, idx) => (
              <AnimatedCard key={item.id} index={idx} className="break-inside-avoid">
                <figure className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden shadow-2xs hover:shadow-md transition-shadow duration-200">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group relative block w-full text-left focus-visible:outline-2 focus-visible:outline-[#D41922]"
                    aria-label={`Preview ${item.title}`}
                  >
                    <div className={`${item.aspectClass} overflow-hidden bg-slate-100 dark:bg-slate-900`}>
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                      />
                    </div>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#141B29]/0 group-hover:bg-[#141B29]/20 transition-colors duration-200 flex items-center justify-center"
                    >
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-slate-900/95 text-[#141B29] dark:text-white text-xs font-semibold shadow-sm">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        View Photo
                      </span>
                    </div>
                  </button>

                  <figcaption className="p-5">
                    <p className="text-xs font-semibold text-[#D41922] dark:text-amber-400">
                      {item.category}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-bold text-[#141B29] dark:text-white">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Image Preview Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#141B29]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white dark:bg-[#111827] rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-xs font-semibold text-[#D41922] dark:text-amber-400">
                  {activeItem.category}
                </p>
                <h3 className="font-display text-lg font-bold text-[#141B29] dark:text-white">
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image preview"
                className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#141B29] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-slate-950 aspect-[16/10] max-h-[68vh] w-full overflow-hidden">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-full object-contain bg-slate-950"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) =>
                          ((prev ?? 0) - 1 + filteredItems.length) % filteredItems.length,
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 dark:bg-slate-900/95 text-[#141B29] dark:text-white shadow-md flex items-center justify-center hover:bg-white dark:hover:bg-slate-800 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => ((prev ?? 0) + 1) % filteredItems.length)
                    }
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 dark:bg-slate-900/95 text-[#141B29] dark:text-white shadow-md flex items-center justify-center hover:bg-white dark:hover:bg-slate-800 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-white dark:bg-[#111827] border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
              <p className="text-sm text-slate-600 dark:text-slate-300">{activeItem.caption}</p>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                {(activeIndex ?? 0) + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
