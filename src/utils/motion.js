/**
 * Centralized animation configuration for Safina Bags Co.
 * All Framer Motion variants, transitions, and accessibility helpers live here.
 * 
 * Design philosophy: Apple / linear.app — smooth, understated, no bounce.
 * Only animate transform + opacity to maintain 60fps and avoid CLS.
 */
import { useReducedMotion } from 'framer-motion';

// ─── Transition Presets ──────────────────────────────────────────────────────

/** Default ease-out curve — feels premium and quick */
export const easeOut = [0.22, 1, 0.36, 1];

/** Smooth spring — no overshoot, like Apple UI */
export const smoothSpring = {
  type: 'spring',
  stiffness: 260,
  damping: 30,
  mass: 1,
};

/** Gentle spring for reveals — slightly softer */
export const gentleSpring = {
  type: 'spring',
  stiffness: 120,
  damping: 24,
  mass: 0.8,
};

// ─── Page Transition Variants ────────────────────────────────────────────────

export const pageVariants = {
  initial: {
    opacity: 0,
    y: 8,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: easeOut,
    },
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 1, 1],
    },
  },
};

/** Reduced-motion fallback: instant show/hide, no transform */
export const pageVariantsReduced = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
};

// ─── Scroll Reveal Variants ─────────────────────────────────────────────────

/** Fade-up reveal for sections entering the viewport */
export const fadeUpVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: easeOut,
    },
  },
};

/** Container variant with staggered children */
export const staggerContainer = (staggerDelay = 0.08) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.1,
    },
  },
});

/** Child variant for stagger groups — fade + slide up */
export const staggerChild = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: easeOut,
    },
  },
};

/** Slide-from-left for Manufacturing steps */
export const slideFromLeft = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      ...gentleSpring,
    },
  },
};

/** Scale reveal for images */
export const scaleReveal = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: easeOut,
    },
  },
};

// ─── Micro-interaction Presets ───────────────────────────────────────────────

/** Hover scale for cards — subtle, no CLS */
export const cardHover = {
  scale: 1.025,
  transition: { duration: 0.3, ease: easeOut },
};

/** Image hover scale — slightly more pronounced */
export const imageHover = {
  scale: 1.05,
  transition: { duration: 0.5, ease: easeOut },
};

/** Star pop animation for interactive ratings */
export const starPop = {
  scale: [1, 1.35, 0.95, 1.1, 1],
  rotate: [0, -8, 6, -3, 0],
  transition: { duration: 0.35, ease: 'easeOut' },
};

// ─── Mobile Menu Variants ────────────────────────────────────────────────────

export const mobileMenuOverlay = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export const mobileMenuDrawer = {
  initial: { x: '-100%' },
  animate: {
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 34,
      mass: 0.9,
    },
  },
  exit: {
    x: '-100%',
    transition: {
      duration: 0.25,
      ease: [0.4, 0, 1, 1],
    },
  },
};

export const mobileMenuStagger = {
  animate: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
};

export const mobileMenuItem = {
  initial: { opacity: 0, x: -16 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: easeOut },
  },
};

// ─── Viewport Config ─────────────────────────────────────────────────────────

/** Consistent viewport settings for whileInView.
 *  Positive margin triggers animation BEFORE element enters viewport,
 *  so motion is already in-progress by the time the user sees it — no jarring pop. */
export const viewportOnce = { once: true, margin: '100px' };
export const viewportOnceDeep = { once: true, margin: '50px' };

// ─── Accessibility Helper ────────────────────────────────────────────────────

/**
 * Hook: returns variants that respect prefers-reduced-motion.
 * Usage: const v = useA11yVariants(normalVariants, reducedVariants)
 */
export function useA11yVariants(normal, reduced) {
  const shouldReduce = useReducedMotion();
  return shouldReduce ? (reduced || getReducedFallback(normal)) : normal;
}

/** Auto-generate a reduced-motion fallback from any variant set */
function getReducedFallback(variants) {
  const reduced = {};
  for (const [key, value] of Object.entries(variants)) {
    reduced[key] = {
      opacity: value.opacity ?? 1,
      transition: { duration: 0.01 },
    };
  }
  return reduced;
}
