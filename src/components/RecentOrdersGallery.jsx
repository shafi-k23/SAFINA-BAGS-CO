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
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section className="py-8 md:py-12 bg-white dark:bg-[#1a2a22] transition-colors overflow-hidden flex flex-col justify-center">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-12 w-full">
        <motion.div 
          className="text-center mb-6 md:mb-8"
          initial={prefersReducedMotion ? { opacity: 0 } : "hidden"}
          whileInView={prefersReducedMotion ? { opacity: 1 } : "visible"}
          viewport={viewportOnce}
          variants={staggerChild}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#1a2a22] dark:text-[#f0f5ee] mb-2">
            Recent Dispatches
          </h2>
          <p className="text-[#2c3e2d] dark:text-[#8a9589] font-sans text-sm md:text-base">
            A live look at real corporate and wholesale orders leaving our factory this week.
          </p>
        </motion.div>

        {/* Master / Detail Gallery Layout */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 md:h-[80vh] min-h-[500px]">
          
          {/* Main Hero Image with Zoom Feature */}
          <motion.div 
            className="w-full md:w-4/5 h-[350px] md:h-full rounded-2xl overflow-hidden bg-white shadow-lg border border-gray-100 dark:bg-black/20 dark:border-white/5 relative flex items-center justify-center p-2 cursor-zoom-in"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.5 }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage.id}
                src={activeImage.src}
                alt={activeImage.alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, scale: isZoomed ? 2.5 : 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ transformOrigin: `${mousePos.x}% ${mousePos.y}%` }}
                className="w-full h-full object-contain drop-shadow-xl pointer-events-none"
                loading="lazy"
              />
            </AnimatePresence>
          </motion.div>

          {/* Thumbnail Strip */}
          <motion.div 
            className="flex md:flex-col overflow-x-auto md:overflow-y-auto md:overflow-x-hidden gap-3 pb-2 md:pb-0 px-1 md:pr-2 snap-x md:snap-y w-full md:w-1/5 h-auto md:h-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                  relative shrink-0 w-24 md:w-full md:h-32 lg:h-40 aspect-[4/3] md:aspect-auto rounded-lg overflow-hidden cursor-pointer snap-center
                  transition-all duration-300 border-2 bg-white dark:bg-black/40
                  ${activeImage.id === order.id 
                    ? 'border-[#2c3e2d] dark:border-[#f0f5ee] shadow-lg scale-100 md:scale-105 z-10' 
                    : 'border-gray-100 dark:border-white/5 opacity-50 hover:opacity-100 hover:scale-100 shadow-sm'
                  }
                `}
              >
                <img 
                  src={order.src} 
                  alt={order.alt} 
                  className="w-full h-full object-contain p-2"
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
