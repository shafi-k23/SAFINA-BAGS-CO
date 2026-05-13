/**
 * Centralized animation configuration for Safina Bags Co.
 * All Framer Motion variants, transitions, and accessibility helpers live here.
 * 
 * Design philosophy: Apple / linear.app — smooth, understated, no bounce.
 * Only animate transform + opacity to maintain 60fps and avoid CLS.
 * 
 * MOBILE-FIRST: All transforms are small (≤12px) to avoid compositor jank
 * on mid-range phones. Springs replaced with tween eases for consistency.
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

/**
 * Mobile-safe tween — replaces springs in whileInView animations.
 * Tweens are deterministic (no physics simulation), cheaper to compute,
 * and won't overshoot/oscillate on 60Hz mobile screens.
 */
export const mobileSafeTween = {
  duration: 0.45,
  ease: easeOut,
};

// ─── Page Transition Variants ────────────────────────────────────────────────

export const pageVariants = {
  initial: {
    opacity: 0,
    y: 6,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: easeOut,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.15,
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
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: mobileSafeTween,
  },
};

/** Container variant with staggered children */
export const staggerContainer = (staggerDelay = 0.06) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.05,
    },
  },
});

/** Child variant for stagger groups — fade + slide up */
export const staggerChild = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: mobileSafeTween,
  },
};

/** Slide-from-left for Manufacturing steps — tween instead of spring */
export const slideFromLeft = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: mobileSafeTween,
  },
};

/** Scale reveal for images */
export const scaleReveal = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: easeOut,
    },
  },
};

// ─── Micro-interaction Presets ───────────────────────────────────────────────

/** Hover scale for cards — subtle, no CLS */
export const cardHover = {
  scale: 1.02,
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
  animate: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

export const mobileMenuDrawer = {
  initial: { x: '-100%' },
  animate: {
    x: 0,
    transition: {
      duration: 0.3,
      ease: easeOut,
    },
  },
  exit: {
    x: '-100%',
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 1, 1],
    },
  },
};

export const mobileMenuStagger = {
  animate: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.1,
    },
  },
};

export const mobileMenuItem = {
  initial: { opacity: 0, x: -10 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.25, ease: easeOut },
  },
};

// ─── Viewport Config ─────────────────────────────────────────────────────────

/** Consistent viewport settings for whileInView.
 *  Positive margin triggers animation BEFORE element enters viewport,
 *  so motion is already in-progress by the time the user sees it — no jarring pop. */
export const viewportOnce = { once: true, margin: '80px' };
export const viewportOnceDeep = { once: true, margin: '40px' };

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
