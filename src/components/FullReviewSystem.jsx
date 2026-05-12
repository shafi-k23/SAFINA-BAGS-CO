import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { getReviews, saveReview } from '../data/reviewsData';
import { starPop, staggerContainer, staggerChild, viewportOnce, useA11yVariants } from '../utils/motion';

export default function FullReviewSystem() {
  const [reviews, setReviews] = useState([]);
  const [formData, setFormData] = useState({ name: '', rating: 5, comment: '' });
  const [submitted, setSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setReviews(getReviews());
  }, []);

  const listContainer = useA11yVariants(staggerContainer(0.05));
  const listItem = useA11yVariants(staggerChild);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.comment) return;

    const newReview = {
      id: Date.now(),
      name: formData.name,
      rating: formData.rating,
      comment: formData.comment,
      date: new Date().toISOString()
    };

    const updated = saveReview(newReview);
    setReviews(updated);
    setSubmitted(true);
    setFormData({ name: '', rating: 5, comment: '' });
    
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="py-16 bg-white dark:bg-[#0a0f0c] transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Column: Form */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : "hidden"}
          whileInView={prefersReducedMotion ? { opacity: 1 } : "visible"}
          viewport={viewportOnce}
          variants={staggerContainer(0.1)}
        >
          <motion.h2 variants={prefersReducedMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : staggerChild} className="text-3xl font-serif text-[#1a2a22] dark:text-[#f0f5ee] mb-6">Leave a Review</motion.h2>
          <motion.p variants={prefersReducedMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : staggerChild} className="text-[#2c3e2d] dark:text-[#8a9589] mb-8 font-sans">
            How was your experience ordering with Safina Bags Co.?
          </motion.p>

          <motion.form variants={prefersReducedMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : staggerChild} onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-label uppercase tracking-widest text-[#1a2a22] dark:text-[#f0f5ee] mb-2">Your Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-[#faf8f4] dark:bg-[#1a2a22] border-0 rounded-lg p-4 text-[#1a2a22] dark:text-white focus:ring-2 focus:ring-primary transition-shadow"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-label uppercase tracking-widest text-[#1a2a22] dark:text-[#f0f5ee] mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <motion.button
                    key={star}
                    type="button"
                    onClick={() => setFormData({...formData, rating: star})}
                    className="focus:outline-none"
                    whileTap={prefersReducedMotion ? {} : starPop}
                  >
                    <Star 
                      size={32} 
                      fill={star <= formData.rating ? "#d4af37" : "none"} 
                      className={star <= formData.rating ? "text-[#d4af37] transition-colors" : "text-gray-300 dark:text-gray-600 transition-colors"} 
                    />
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-label uppercase tracking-widest text-[#1a2a22] dark:text-[#f0f5ee] mb-2">Your Review</label>
              <textarea 
                required
                rows={4}
                className="w-full bg-[#faf8f4] dark:bg-[#1a2a22] border-0 rounded-lg p-4 text-[#1a2a22] dark:text-white focus:ring-2 focus:ring-primary transition-shadow"
                value={formData.comment}
                onChange={(e) => setFormData({...formData, comment: e.target.value})}
              />
            </div>

            <motion.button 
              type="submit"
              whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
              whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
              className="w-full py-4 bg-primary text-on-primary font-label uppercase tracking-widest rounded-lg transition-colors bg-[#1a2a22] text-[#ffffff] dark:bg-[#c5d5bf] dark:text-[#1a2a22] will-change-transform"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={submitted ? "thanks" : "submit"}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="block"
                >
                  {submitted ? "Thank You!" : "Submit Review"}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </motion.form>
        </motion.div>

        {/* Right Column: List */}
        <motion.div 
          className="max-h-[600px] overflow-y-auto pr-2 custom-scrollbar"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={prefersReducedMotion ? { visible: { transition: { staggerChildren: 0 } } } : staggerContainer(0.08)}
        >
          <motion.h2 variants={prefersReducedMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : staggerChild} className="text-3xl font-serif text-[#1a2a22] dark:text-[#f0f5ee] mb-6">Recent Reviews</motion.h2>
          <AnimatePresence>
            <div className="space-y-4">
              {reviews.map((review) => (
                <motion.div 
                  key={review.id} 
                  variants={prefersReducedMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : staggerChild}
                  initial="hidden"
                  animate="visible"
                  layout
                  className="p-6 rounded-2xl bg-[#faf8f4] dark:bg-[#1a2a22] shadow-sm will-change-transform"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-headline font-bold text-[#1a2a22] dark:text-[#f0f5ee]">{review.name}</h4>
                      <span className="text-xs text-black/50 dark:text-white/50">{new Date(review.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill={i < review.rating ? "#d4af37" : "none"} className={i < review.rating ? "text-[#d4af37]" : "text-gray-300"} />
                      ))}
                    </div>
                  </div>
                  <p className="text-[#2c3e2d] dark:text-[#c5d5bf] font-sans">
                    "{review.comment}"
                  </p>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
