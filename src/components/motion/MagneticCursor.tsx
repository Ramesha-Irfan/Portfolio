import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

type CursorVariant = 'default' | 'pointer' | 'card';

export function MagneticCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.4 });
  const dotX = useSpring(cursorX, { stiffness: 700, damping: 38, mass: 0.15 });
  const dotY = useSpring(cursorY, { stiffness: 700, damping: 38, mass: 0.15 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateEnabled = () => setEnabled(finePointer.matches && !prefersReduced);
    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);
    return () => finePointer.removeEventListener('change', updateEnabled);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest(
        'a, button, [data-cursor="button"]'
      ) as HTMLElement | null;
      const cardEl = target?.closest('[data-cursor="card"]') as HTMLElement | null;

      if (interactiveEl) {
        setVariant('pointer');
        const rect = interactiveEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        cursorX.set(e.clientX + (centerX - e.clientX) * 0.25);
        cursorY.set(e.clientY + (centerY - e.clientY) * 0.25);
      } else if (cardEl) {
        setVariant('card');
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
      } else {
        setVariant('default');
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, visible, cursorX, cursorY]);

  if (!enabled || !visible) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Magnetic Outer Ring / Card View Indicator */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={
          variant === 'card'
            ? {
                width: 64,
                height: 64,
                backgroundColor: 'rgba(16, 36, 63, 0.92)',
                borderColor: 'rgba(245, 213, 71, 0.90)',
              }
            : variant === 'pointer'
              ? {
                  width: 44,
                  height: 44,
                  backgroundColor: 'rgba(245, 213, 71, 0.16)',
                  borderColor: 'rgba(245, 213, 71, 0.90)',
                }
              : {
                  width: 30,
                  height: 30,
                  backgroundColor: 'rgba(197, 165, 104, 0.05)',
                  borderColor: 'rgba(197, 165, 104, 0.65)',
                }
        }
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        {variant === 'card' && (
          <span className="text-[11px] font-bold tracking-wide text-[#F5D547]">
            View
          </span>
        )}
      </motion.div>

      {/* Center Precision Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: variant === 'card' ? 0 : variant === 'pointer' ? 0.6 : 1,
          opacity: variant === 'card' ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="absolute left-0 top-0 h-2 w-2 rounded-full bg-[#C5A568]"
      />
    </div>
  );
}
