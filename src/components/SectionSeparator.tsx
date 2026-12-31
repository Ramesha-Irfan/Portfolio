import { motion, useReducedMotion } from 'motion/react';
import { LUXURY_EASE } from './motion/MotionPrimitives';

type PaletteSurface = '#FFFDF7' | '#F8F4EC' | '#171717';

interface SectionSeparatorProps {
  topBg: PaletteSurface;
  bottomBg: PaletteSurface;
  label: string;
}

export function SectionSeparator({
  topBg,
  bottomBg,
  label,
}: SectionSeparatorProps) {
  const prefersReduced = useReducedMotion();
  const isTargetDark = bottomBg === '#171717';

  return (
    <div className="relative w-full select-none overflow-hidden">
      {/* Top & Bottom Section Surface Split */}
      <div aria-hidden="true" className="flex flex-col">
        <div
          className="h-8 w-full sm:h-10"
          style={{ backgroundColor: topBg }}
        />
        <div
          className="h-8 w-full sm:h-10"
          style={{ backgroundColor: bottomBg }}
        />
      </div>

      {/* Architectural Horizontal Rule & Prominent Section Heading Node */}
      <div className="pointer-events-none absolute inset-0 flex items-center">
        <div className="mx-auto flex w-full max-w-6xl items-center px-4 sm:px-6 lg:px-8">
          <span
            aria-hidden="true"
            className="hidden h-3 w-px bg-[#C5A568]/75 sm:block"
          />

          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="h-px flex-1 origin-right bg-gradient-to-r from-[#C5A568]/20 via-[#C5A568]/75 to-[#C5A568]"
          />

          <motion.div
            initial={
              prefersReduced ? false : { opacity: 0, scale: 0.94, y: 4 }
            }
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.08, ease: LUXURY_EASE }}
            className={`mx-2.5 inline-flex max-w-[calc(100%-3rem)] items-center justify-center gap-2.5 rounded-md border px-4 py-1.5 text-center font-mono text-xs font-bold uppercase tracking-[0.14em] shadow-md sm:mx-4 sm:px-5 sm:py-2 sm:text-[13px] ${
              isTargetDark
                ? 'border-[#C5A568] bg-[#FFFDF7] text-[#10243F]'
                : 'border-[#C5A568] bg-[#10243F] text-[#FFFDF7]'
            }`}
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 rotate-45 bg-[#F5D547]"
            />
            <span>{label}</span>
          </motion.div>

          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="h-px flex-1 origin-left bg-gradient-to-l from-[#C5A568]/20 via-[#C5A568]/75 to-[#C5A568]"
          />

          <span
            aria-hidden="true"
            className="hidden h-3 w-px bg-[#C5A568]/75 sm:block"
          />
        </div>
      </div>
    </div>
  );
}
