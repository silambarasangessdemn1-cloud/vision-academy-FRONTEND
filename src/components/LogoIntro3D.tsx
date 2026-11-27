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
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 1750);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 2200);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="vision-3d-intro"
          initial={{opacity: 1}}
          exit={{opacity: 0, scale: 1.03}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#FEF3C7] dark:from-[#060913] dark:via-[#0B1220] dark:to-[#161210] px-6 select-none print:hidden"
          role="dialog"
          aria-label="Vision Academy Welcome Animation"
        >
          {/* Ambient Tri-Color Brand Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] rounded-full bg-gradient-to-tr from-[#D41922]/20 via-[#F59E0B]/20 to-[#0EA5E9]/25 blur-3xl"
          />

          {/* Skip Intro Button */}
          <button
            type="button"
            onClick={() => {
              setExiting(true);
              window.setTimeout(onComplete, 260);
            }}
            className="absolute top-5 right-5 px-4 py-2 rounded-xl text-xs font-semibold text-[#141B29] dark:text-slate-200 bg-white/85 dark:bg-slate-800/85 border border-slate-200 dark:border-slate-700 hover:border-[#D41922] dark:hover:border-[#F59E0B] transition-colors backdrop-blur-sm"
          >
            Skip Intro
          </button>

          {/* 3D Perspective Stage */}
          <div
            className="relative flex flex-col items-center text-center"
            style={{perspective: '1200px'}}
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.72,
                rotateY: -55,
                rotateX: 18,
                z: -160,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                rotateY: 0,
                rotateX: 0,
                z: 0,
              }}
              transition={{
                duration: 0.95,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{transformStyle: 'preserve-3d'}}
              className="relative"
            >
              {/* Layered 3D Backplate Depth */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#D41922]/25 via-[#F59E0B]/25 to-[#0EA5E9]/25 blur-md"
                style={{transform: 'translateZ(-24px)'}}
              />

              <div className="relative rounded-3xl bg-white/95 dark:bg-white p-5 sm:p-7 shadow-2xl border border-white/80 ring-1 ring-slate-200/70">
                <motion.img
                  src={ACADEMY_INFO.logoPath}
                  alt="Vision Academy Logo"
                  initial={{rotateY: 22}}
                  animate={{rotateY: 0}}
                  transition={{duration: 1.05, ease: [0.16, 1, 0.3, 1]}}
                  className="w-36 h-36 sm:w-44 sm:h-44 object-contain"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.55, ease: [0.16, 1, 0.3, 1]}}
              className="mt-7 space-y-1.5"
            >
              <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141B29] dark:text-white">
                VISION ACADEMY
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#D41922] dark:text-amber-400">
                {ACADEMY_INFO.locationDisplay} · NEET · JEE · KCET
              </p>
            </motion.div>

            {/* Smooth Progress Hairline */}
            <div className="mt-5 w-44 h-1 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
              <motion.div
                initial={{scaleX: 0}}
                animate={{scaleX: 1}}
                transition={{duration: 1.65, ease: 'easeInOut'}}
                className="h-full w-full origin-left bg-gradient-to-r from-[#D41922] via-[#F59E0B] to-[#0EA5E9]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
