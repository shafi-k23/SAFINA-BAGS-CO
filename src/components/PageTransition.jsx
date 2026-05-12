/**
 * PageTransition — wraps route content with AnimatePresence crossfade.
 * 
 * Key design decisions:
 * - mode="wait" ensures exit completes before enter starts → no overlap flicker
 * - Uses location.pathname as key to trigger transitions on route change
 * - Respects prefers-reduced-motion via useReducedMotion
 * - Does NOT fight with React.Suspense — AnimatePresence wraps the *resolved* 
 *   content, not the Suspense boundary itself
 * - Scrolls to top on every route change for native-app feel
 */
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { pageVariants, pageVariantsReduced } from '../utils/motion';

export default function PageTransition({ children }) {
  const location = useLocation();
  const shouldReduce = useReducedMotion();
  const variants = shouldReduce ? pageVariantsReduced : pageVariants;

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{ willChange: 'opacity, transform' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
