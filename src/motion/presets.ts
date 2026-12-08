import type { Transition, Variants } from 'motion/react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const EDITORIAL_TRANSITION: Transition = {
  duration: 0.75,
  ease: EDITORIAL_EASE,
};

export const SNAPPY_SPRING: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

export const SMOOTH_SCROLL_SPRING = {
  stiffness: 85,
  damping: 26,
  mass: 0.55,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
} as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: EDITORIAL_TRANSITION,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EDITORIAL_EASE,
    },
  },
};

export const maskRevealVariants: Variants = {
  hidden: { y: '105%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: EDITORIAL_EASE,
    },
  },
};
