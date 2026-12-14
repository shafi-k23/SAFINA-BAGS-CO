import React from 'react';
import { Link } from 'react-router-dom';

/**
 * MobileNextStep — A mobile-only navigation CTA that guides users to the next page.
 * Shown only on screens below md breakpoint. Provides a primary action and an
 * optional secondary "go back" link for clear navigation flow.
 * 
 * Pure CSS animation (no framer-motion) to avoid jitter on low-end phones.
 */
export default function MobileNextStep({ 
  primaryText, 
  primaryTo, 
  secondaryText, 
  secondaryTo,
  icon = 'arrow_forward'
}) {
  return (
    <div className="next-step block md:hidden mt-6 mb-2 px-4">
      {/* Primary CTA */}
      <Link
        to={primaryTo}
        className="mobile-next-cta group flex items-center justify-between w-full px-6 py-4 rounded-2xl bg-gradient-to-r from-[#1a2a22] to-[#2c3e2d] dark:from-[#c5d5bf] dark:to-[#dbe7d8] text-white dark:text-[#0a0f0c] shadow-lg shadow-[#1a2a22]/20 dark:shadow-[#c5d5bf]/15 active:scale-[0.97] transition-transform duration-150"
      >
        <div className="flex flex-col">
          <span className="text-[10px] tracking-[0.2em] uppercase opacity-70 font-body mb-0.5">
            Continue Exploring
          </span>
          <span className="text-base font-bold font-headline">
            {primaryText}
          </span>
        </div>
        <span className="material-symbols-outlined text-[22px] opacity-80 group-active:translate-x-1 transition-transform duration-200">
          {icon}
        </span>
      </Link>

      {/* Secondary Link */}
      {secondaryText && secondaryTo && (
        <Link
          to={secondaryTo}
          className="flex items-center justify-center gap-1.5 mt-3 py-2 text-[11px] tracking-[0.15em] uppercase font-bold font-body text-on-surface-variant dark:text-[#8a9589] active:text-[#1a2a22] dark:active:text-white transition-colors"
        >
          <span className="material-symbols-outlined text-[14px]">arrow_back</span>
          {secondaryText}
        </Link>
      )}
    </div>
  );
}
