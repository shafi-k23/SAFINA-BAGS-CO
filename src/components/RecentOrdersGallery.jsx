import React from 'react';
import { m as motion, useReducedMotion } from 'framer-motion';
import { staggerContainer, staggerChild, cardHover, viewportOnce, useA11yVariants } from '../utils/motion';

// Using actual images from public/images
const recentOrders = [
  { id: 1, src: "/images/recdis (1).webp", alt: "Dispatch Batch 1" },
  { id: 2, src: "/images/recdis (2).webp", alt: "Dispatch Batch 2" },
  { id: 3, src: "/images/recdis (3).webp", alt: "Dispatch Batch 3" },
  { id: 4, src: "/images/recdis (4).webp", alt: "Dispatch Batch 4" },
  { id: 5, src: "/images/recdis (5).webp", alt: "Dispatch Batch 5" },
  { id: 6, src: "/images/recdis (6).webp", alt: "Dispatch Batch 6" },
  { id: 7, src: "/images/recdis (7).webp", alt: "Dispatch Batch 7" },
  { id: 8, src: "/images/recdis (8).webp", alt: "Dispatch Batch 8" },
  { id: 9, src: "/images/recdis (9).webp", alt: "Dispatch Batch 9" },
  { id: 10, src: "/images/recdis (10).webp", alt: "Dispatch Batch 10" },
  { id: 11, src: "/images/recdis (11).webp", alt: "Dispatch Batch 11" },
  { id: 12, src: "/images/recdis12.webp", alt: "Dispatch Batch 12" },
  { id: 13, src: "/images/recdis13.webp", alt: "Dispatch Batch 13" },
  { id: 14, src: "/images/recdis14.webp", alt: "Dispatch Batch 14" },
];

export default function RecentOrdersGallery() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-[#1a2a22] transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <motion.div 
          className="text-center mb-12"
          initial={prefersReducedMotion ? { opacity: 0 } : "hidden"}
          whileInView={prefersReducedMotion ? { opacity: 1 } : "visible"}
          viewport={viewportOnce}
          variants={staggerChild}
        >
          <h2 className="text-3xl md:text-5xl font-serif text-[#1a2a22] dark:text-[#f0f5ee] mb-4">
            Recent Dispatches
          </h2>
          <p className="text-[#2c3e2d] dark:text-[#8a9589] font-sans">
            A live look at real corporate and wholesale orders leaving our factory this week.
          </p>
        </motion.div>

        {/* Clean Minimalist Grid — GPU-accelerated cards */}
        <motion.div 
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:pb-0 md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={prefersReducedMotion ? { visible: { transition: { staggerChildren: 0 } } } : staggerContainer()}
        >
          {recentOrders.map((order) => (
            <motion.div 
              key={order.id} 
              variants={prefersReducedMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : staggerChild}
              whileHover={prefersReducedMotion ? {} : cardHover}
              className="shrink-0 w-[85%] sm:w-[60%] snap-center md:w-auto overflow-hidden rounded-xl group cursor-pointer border border-black/5 dark:border-white/5 bg-white shadow-sm hover:shadow-lg transition-shadow duration-300 transform-gpu will-change-[transform,opacity] [backface-visibility:hidden]"
            >
              <div className="relative bg-white">
                <img 
                  src={order.src} 
                  alt={order.alt} 
                  className="w-full h-auto object-cover transform-gpu transition-transform duration-700 group-hover:scale-105 [backface-visibility:hidden]"
                  loading="lazy"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
