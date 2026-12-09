import type { Variants } from 'framer-motion';

export const LUXY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.02,
} as const;

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: LUXY_EASE,
    },
  }),
};

export const scaleRevealVariant: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: LUXY_EASE,
    },
  }),
};
