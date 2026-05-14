import React, { useState } from 'react';
import { m as motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { staggerContainer, staggerChild, viewportOnce } from '../utils/motion';

// Using actual images from public/images
const recentOrders = [
  { id: 1, src: "/images/recdis_1.webp", alt: "Dispatch Batch 1" },
  { id: 2, src: "/images/recdis_2.webp", alt: "Dispatch Batch 2" },
  { id: 3, src: "/images/recdis_3.webp", alt: "Dispatch Batch 3" },
  { id: 4, src: "/images/recdis_4.webp", alt: "Dispatch Batch 4" },
  { id: 5, src: "/images/recdis_5.webp", alt: "Dispatch Batch 5" },
  { id: 6, src: "/images/recdis_6.webp", alt: "Dispatch Batch 6" },
  { id: 7, src: "/images/recdis_7.webp", alt: "Dispatch Batch 7" },
  { id: 8, src: "/images/recdis_8.webp", alt: "Dispatch Batch 8" },
  { id: 9, src: "/images/recdis_9.webp", alt: "Dispatch Batch 9" },
  { id: 10, src: "/images/recdis_10.webp", alt: "Dispatch Batch 10" },
  { id: 11, src: "/images/recdis_11.webp", alt: "Dispatch Batch 11" },
  { id: 12, src: "/images/recdis12.webp", alt: "Dispatch Batch 12" },
  { id: 13, src: "/images/recdis13.webp", alt: "Dispatch Batch 13" },
  { id: 14, src: "/images/recdis14.webp", alt: "Dispatch Batch 14" },
];

export default function RecentOrdersGallery() {
  const prefersReducedMotion = useReducedMotion();
  const [activeImage, setActiveImage] = useState(recentOrders[0]);

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-[#1a2a22] transition-colors overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-12">
        <motion.div 
          className="text-center mb-10 md:mb-14"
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

        {/* Master / Detail Gallery Layout */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 md:h-[500px] lg:h-[600px]">
          
          {/* Main Hero Image */}
          <motion.div 
            className="w-full md:w-3/4 h-[350px] md:h-full rounded-2xl overflow-hidden bg-gray-50 dark:bg-black/20 shadow-inner relative flex items-center justify-center p-2 md:p-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.6 }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage.id}
                src={activeImage.src}
                alt={activeImage.alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </AnimatePresence>
          </motion.div>

          {/* Thumbnail Strip */}
          <motion.div 
            className="flex md:flex-col overflow-x-auto md:overflow-y-auto md:overflow-x-hidden gap-3 pb-4 md:pb-0 px-1 md:pr-2 snap-x md:snap-y mb-[-16px] md:mb-0 w-full md:w-1/4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer(0.05)}
          >
            {recentOrders.map((order) => (
              <motion.div
                key={order.id}
                variants={staggerChild}
                onClick={() => setActiveImage(order)}
                className={`
                  relative shrink-0 w-24 md:w-full md:h-32 aspect-[4/3] md:aspect-auto rounded-lg overflow-hidden cursor-pointer snap-center
                  transition-all duration-300 border-2 bg-gray-50 dark:bg-black/40
                  ${activeImage.id === order.id 
                    ? 'border-[#2c3e2d] dark:border-[#f0f5ee] shadow-md scale-105' 
                    : 'border-transparent opacity-60 hover:opacity-100'
                  }
                `}
              >
                <img 
                  src={order.src} 
                  alt={order.alt} 
                  className="w-full h-full object-contain p-1"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
