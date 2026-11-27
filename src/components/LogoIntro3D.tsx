import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ACADEMY_INFO} from '../data/academyData';

interface LogoIntro3DProps {
  onComplete: () => void;
}

export function LogoIntro3D({onComplete}: LogoIntro3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // If user already saw the intro in this session or prefers reduced motion, skip instantly
    try {
      if (typeof window !== 'undefined' && window.sessionStorage.getItem('vision_intro_seen')) {
        onComplete();
        return;
      }
    } catch {
      // Ignore sessionStorage errors
    }

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 700);

    const doneTimer = window.setTimeout(() => {
      try {
        if (typeof window !== 'undefined') {
          window.sessionStorage.setItem('vision_intro_seen', '1');
        }
      } catch {
        // Ignore sessionStorage errors
      }
      onComplete();
    }, 950);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  const handleSkip = () => {
    try {
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem('vision_intro_seen', '1');
      }
    } catch {
      // Ignore
    }
    setExiting(true);
    window.setTimeout(onComplete, 150);
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="vision-3d-intro"
          initial={{opacity: 1}}
          exit={{opacity: 0, scale: 1.02}}
          transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/95 dark:bg-[#060913]/95 backdrop-blur-md px-6 select-none print:hidden"
          role="dialog"
          aria-label="Vision Academy Welcome Animation"
        >
          {/* Ambient Tri-Color Brand Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-tr from-[#D41922]/15 via-[#F59E0B]/15 to-[#0EA5E9]/15 blur-2xl"
          />

          {/* Skip Intro Button */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute top-5 right-5 sm:top-7 sm:right-7 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white bg-slate-100/90 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors shadow-2xs z-20"
          >
            Skip Intro
          </button>

          {/* Central Logo Graphic */}
          <motion.div
            initial={{scale: 0.85, opacity: 0, y: 12}}
            animate={{scale: 1, opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="relative flex flex-col items-center text-center z-10"
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl sm:rounded-3xl bg-white dark:bg-white p-2.5 shadow-xl border border-slate-200/80 mb-4 flex items-center justify-center">
              <img
                src={ACADEMY_INFO.logoPath}
                alt="Vision Academy Logo"
                className="w-full h-full object-contain"
              />
            </div>

            <h2 className="font-display font-black text-xl sm:text-2xl tracking-tight text-slate-900 dark:text-white">
              VISION <span className="bg-gradient-to-r from-[#D41922] to-[#EA580C] bg-clip-text text-transparent">ACADEMY</span>
            </h2>
            <p className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 mt-1 uppercase tracking-wider">
              NEET · JEE · KCET Coaching
            </p>
            <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 mt-0.5">
              Chitradurga, Karnataka
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
