import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { SMOOTH_SCROLL_SPRING } from './presets';

interface SectionTransitionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Editorial scroll-linked section entrance:
 * - Expanding architectural hairline across the top edge
 * - Subtle depth scale & vertical lift driven by scroll progress
 * Note: Do NOT wrap sections that rely on `position: sticky` (like Projects),
 * since transforms on ancestors break sticky positioning.
 */
export const SectionTransition: React.FC<SectionTransitionProps> = ({
  children,
  className,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.35'],
  });

  const smooth = useSpring(scrollYProgress, SMOOTH_SCROLL_SPRING);
  const y = useTransform(smooth, [0, 1], [56, 0]);
  const scale = useTransform(smooth, [0, 1], [0.965, 1]);
  const opacity = useTransform(smooth, [0, 0.75, 1], [0.25, 0.92, 1]);
  const lineScaleX = useTransform(smooth, [0.05, 0.9], [0, 1]);

  return (
    <div ref={ref} className={`section-transition-wrap ${className ?? ''}`}>
      <div className="section-container">
        <motion.div
          className="editorial-divider"
          style={{ scaleX: lineScaleX }}
          aria-hidden="true"
        />
      </div>
      <motion.div style={{ y, scale, opacity }}>
        {children}
      </motion.div>
    </div>
  );
};
