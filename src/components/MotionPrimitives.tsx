import {ReactNode} from 'react';
import {motion} from 'motion/react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface AnimatedHeadingProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
  delay?: number;
  withAccentBar?: boolean;
}

export function AnimatedHeading({
  children,
  as = 'h2',
  className = '',
  immediate = false,
  delay = 0,
  withAccentBar = false,
}: AnimatedHeadingProps) {
  const Component = motion[as];

  const animationProps = immediate
    ? {
        initial: {opacity: 0, y: 16},
        animate: {opacity: 1, y: 0},
      }
    : {
        initial: {opacity: 0, y: 16},
        whileInView: {opacity: 1, y: 0},
        viewport: {once: true, amount: 0.2},
      };

  return (
    <div className="inline-block max-w-full">
      <Component
        {...animationProps}
        transition={{duration: 0.45, delay, ease: EASE_OUT_EXPO}}
        className={className}
        style={{textWrap: 'balance'}}
      >
        {children}
      </Component>
      {withAccentBar && (
        <motion.span
          aria-hidden="true"
          {...(immediate
            ? {initial: {scaleX: 0}, animate: {scaleX: 1}}
            : {
                initial: {scaleX: 0},
                whileInView: {scaleX: 1},
                viewport: {once: true, amount: 0.2},
              })}
          transition={{duration: 0.5, delay: delay + 0.12, ease: EASE_OUT_EXPO}}
          className="mt-3 block h-1 w-16 origin-left rounded-full bg-gradient-to-r from-[#D41922] via-[#F59E0B] to-[#0EA5E9]"
        />
      )}
    </div>
  );
}

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  index?: number;
  immediate?: boolean;
  hoverLift?: boolean;
}

export function AnimatedCard({
  children,
  className = '',
  index = 0,
  immediate = false,
  hoverLift = true,
}: AnimatedCardProps) {
  const animationProps = immediate
    ? {
        initial: {opacity: 0, y: 18},
        animate: {opacity: 1, y: 0},
      }
    : {
        initial: {opacity: 0, y: 18},
        whileInView: {opacity: 1, y: 0},
        viewport: {once: true, amount: 0.12},
      };

  return (
    <motion.div
      {...animationProps}
      whileHover={hoverLift ? {y: -4} : undefined}
      transition={{
        duration: 0.38,
        delay: Math.min(index * 0.06, 0.3),
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
