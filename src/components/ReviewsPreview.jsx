import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getReviews } from '../data/reviewsData';
import { motion, useReducedMotion } from 'framer-motion';
import { staggerContainer, staggerChild, cardHover, viewportOnce, useA11yVariants } from '../utils/motion';

export default function ReviewsPreview() {
  const [reviews, setReviews] = useState([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setReviews(getReviews().slice(0, 3)); // Show top 3
  }, []);

  const container = useA11yVariants(staggerContainer(0.1));
  const item = useA11yVariants(staggerChild);

  return (
    <section className="py-16 md:py-24 bg-[#faf8f4] dark:bg-[#0a0f0c] transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <motion.div 
          className="text-center mb-12"
          initial={prefersReducedMotion ? { opacity: 0 } : "hidden"}
          whileInView={prefersReducedMotion ? { opacity: 1 } : "visible"}
          viewport={viewportOnce}
          variants={staggerChild}
        >
          <h2 className="text-3xl md:text-5xl font-serif text-[#1a2a22] dark:text-[#f0f5ee] mb-4">
            Trusted by the Best
          </h2>
          <p className="text-[#2c3e2d] dark:text-[#8a9589] font-sans">
            Hear from our satisfied B2B and wholesale clients.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={prefersReducedMotion ? { visible: { transition: { staggerChildren: 0 } } } : staggerContainer(0.1)}
        >
          {reviews.map((review) => (
            <motion.div 
              key={review.id} 
              variants={prefersReducedMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : staggerChild}
              whileHover={prefersReducedMotion ? {} : cardHover}
              className="p-6 rounded-2xl bg-white dark:bg-[#1a2a22] shadow-sm border border-black/5 dark:border-white/5 transition-colors will-change-transform"
            >
              <div className="flex gap-1 mb-4 text-[#d4af37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "text-[#d4af37]" : "text-gray-300 dark:text-gray-600"} />
                ))}
              </div>
              <p className="text-[#2c3e2d] dark:text-[#c5d5bf] font-sans mb-6 line-clamp-3">
                "{review.comment}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#eaf0e7] dark:bg-[#2c3e2d] flex items-center justify-center text-[#1a2a22] dark:text-[#ffffff] font-headline font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-headline font-bold text-[#1a2a22] dark:text-[#f0f5ee]">{review.name}</h4>
                  <span className="text-xs text-black/50 dark:text-white/50">{new Date(review.date).toLocaleDateString()}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center"
          initial={prefersReducedMotion ? { opacity: 0 } : "hidden"}
          whileInView={prefersReducedMotion ? { opacity: 1 } : "visible"}
          viewport={viewportOnce}
          variants={staggerChild}
        >
          <Link to="/contact" className="inline-block px-8 py-3 bg-[#1a2a22] hover:bg-[#2c3e2d] text-[#ffffff] dark:bg-[#eaf0e7] dark:hover:bg-[#c5d5bf] dark:text-[#1a2a22] transition-colors rounded-md font-label uppercase tracking-widest text-sm">
            Read All Reviews
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
