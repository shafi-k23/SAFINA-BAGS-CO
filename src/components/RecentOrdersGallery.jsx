import React, { useState, useRef, useCallback, useEffect } from 'react';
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

// Helper: distance between two touch points
function getTouchDistance(t1, t2) {
  return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
}

// Helper: midpoint between two touch points
function getTouchMidpoint(t1, t2) {
  return {
    x: (t1.clientX + t2.clientX) / 2,
    y: (t1.clientY + t2.clientY) / 2,
  };
}

// Detect mobile / touch device
const isTouchDevice = () => 'ontouchstart' in window || navigator.maxTouchPoints > 0;

export default function RecentOrdersGallery() {
  const prefersReducedMotion = useReducedMotion();
  const [activeImage, setActiveImage] = useState(recentOrders[0]);

  // --- Desktop zoom state (hover-based, unchanged) ---
  const [desktopZoomed, setDesktopZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  // --- Mobile pinch-to-zoom state ---
  // All mobile zoom uses transformOrigin: 50% 50% (center)
  // Pan is in screen pixels via translate(), applied BEFORE scale
  const [mobileScale, setMobileScale] = useState(1);
  const [mobilePan, setMobilePan] = useState({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false);

  const containerRef = useRef(null);
  const pinchRef = useRef({
    startDistance: 0,
    startScale: 1,
    startPan: { x: 0, y: 0 },
    startMid: { x: 0, y: 0 },
    isPinching: false,
    lastTap: 0,
    panStartTouch: { x: 0, y: 0 },
    panStartOffset: { x: 0, y: 0 },
    isPanning: false,
  });

  // Reset zoom when image changes
  useEffect(() => {
    setMobileScale(1);
    setMobilePan({ x: 0, y: 0 });
    setDesktopZoomed(false);
    setIsInteracting(false);
  }, [activeImage]);

  // Clamp pan to keep the image edges within view
  // With transform: translate(tx,ty) scale(s) and origin at center,
  // the max pan in each direction is container_dimension * (scale - 1) / 2
  const clampPan = useCallback((pan, scale) => {
    if (scale <= 1) return { x: 0, y: 0 };
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return pan;
    const maxX = (rect.width * (scale - 1)) / 2;
    const maxY = (rect.height * (scale - 1)) / 2;
    return {
      x: Math.max(-maxX, Math.min(maxX, pan.x)),
      y: Math.max(-maxY, Math.min(maxY, pan.y)),
    };
  }, []);

  // --- Desktop: hover zoom handlers (unchanged) ---
  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  // --- Mobile: pinch-to-zoom + double-tap + pan handlers ---
  const handleTouchStart = useCallback((e) => {
    const ref = pinchRef.current;

    if (e.touches.length === 2) {
      // Pinch start
      e.preventDefault();
      setIsInteracting(true);
      ref.isPinching = true;
      ref.isPanning = false;
      ref.startDistance = getTouchDistance(e.touches[0], e.touches[1]);
      ref.startScale = mobileScale;
      ref.startPan = { ...mobilePan };

      // Store starting midpoint relative to container
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        const mid = getTouchMidpoint(e.touches[0], e.touches[1]);
        ref.startMid = {
          x: mid.x - rect.left,
          y: mid.y - rect.top,
        };
      }
    } else if (e.touches.length === 1 && mobileScale > 1) {
      // Single finger pan when zoomed in
      e.preventDefault();
      setIsInteracting(true);
      ref.isPanning = true;
      ref.isPinching = false;
      ref.panStartTouch = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
      ref.panStartOffset = { ...mobilePan };
    }

    // Double-tap detection
    if (e.touches.length === 1) {
      const now = Date.now();
      if (now - ref.lastTap < 300) {
        // Double tap — toggle zoom
        e.preventDefault();
        setIsInteracting(false);
        if (mobileScale > 1) {
          // Zoom out
          setMobileScale(1);
          setMobilePan({ x: 0, y: 0 });
        } else {
          // Zoom into tap position
          const rect = containerRef.current?.getBoundingClientRect();
          if (rect) {
            const tapX = e.touches[0].clientX - rect.left;
            const tapY = e.touches[0].clientY - rect.top;
            const targetScale = 2.5;
            // Calculate pan to center the tapped point on screen
            // With translate(tx,ty) scale(s) and origin=center:
            //   screen_pos = container_center + s*(point - center) + translate
            //   To put point at screen center: translate = -s * (point - center)
            const rawPan = {
              x: -targetScale * (tapX - rect.width / 2),
              y: -targetScale * (tapY - rect.height / 2),
            };
            const maxX = (rect.width * (targetScale - 1)) / 2;
            const maxY = (rect.height * (targetScale - 1)) / 2;
            setMobilePan({
              x: Math.max(-maxX, Math.min(maxX, rawPan.x)),
              y: Math.max(-maxY, Math.min(maxY, rawPan.y)),
            });
            setMobileScale(targetScale);
          }
        }
      }
      ref.lastTap = now;
    }
  }, [mobileScale, mobilePan]);

  const handleTouchMove = useCallback((e) => {
    const ref = pinchRef.current;

    if (ref.isPinching && e.touches.length === 2) {
      e.preventDefault();
      const newDist = getTouchDistance(e.touches[0], e.touches[1]);
      const ratio = newDist / ref.startDistance;
      const newScale = Math.max(1, Math.min(4, ref.startScale * ratio));
      setMobileScale(newScale);

      // Keep the pinch midpoint stable on screen
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        const mid = getTouchMidpoint(e.touches[0], e.touches[1]);
        const currentMid = {
          x: mid.x - rect.left,
          y: mid.y - rect.top,
        };
        const scaleFactor = newScale / ref.startScale;
        // Pan formula: keeps the content under the initial midpoint stationary,
        // plus follows any finger translation
        const rawPan = {
          x: (ref.startMid.x - rect.width / 2) * (1 - scaleFactor) + ref.startPan.x * scaleFactor + (currentMid.x - ref.startMid.x),
          y: (ref.startMid.y - rect.height / 2) * (1 - scaleFactor) + ref.startPan.y * scaleFactor + (currentMid.y - ref.startMid.y),
        };
        setMobilePan(clampPan(rawPan, newScale));
      }

      if (newScale <= 1) {
        setMobilePan({ x: 0, y: 0 });
      }
    } else if (ref.isPanning && e.touches.length === 1 && mobileScale > 1) {
      e.preventDefault();
      const rawPan = {
        x: ref.panStartOffset.x + (e.touches[0].clientX - ref.panStartTouch.x),
        y: ref.panStartOffset.y + (e.touches[0].clientY - ref.panStartTouch.y),
      };
      setMobilePan(clampPan(rawPan, mobileScale));
    }
    // When not pinching and not zoomed in, do nothing — browser handles native scroll
  }, [mobileScale, clampPan]);

  const handleTouchEnd = useCallback((e) => {
    const ref = pinchRef.current;
    if (e.touches.length < 2) {
      ref.isPinching = false;
    }
    if (e.touches.length === 0) {
      ref.isPanning = false;
      setIsInteracting(false);
      // Snap back to 1x if close enough
      if (mobileScale < 1.15) {
        setMobileScale(1);
        setMobilePan({ x: 0, y: 0 });
      }
    }
  }, [mobileScale]);

  const isMobileZoomed = mobileScale > 1;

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
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 md:h-[80vh] md:min-h-[500px]">
          
          {/* Main Hero Image with Zoom Feature */}
          <motion.div
            ref={containerRef}
            className={`w-full md:w-4/5 h-[420px] sm:h-[480px] md:h-full rounded-2xl overflow-hidden bg-white shadow-lg relative flex items-center justify-center cursor-zoom-in ${isMobileZoomed ? 'touch-none' : ''}`}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.5 }}
            // Desktop-only handlers
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setDesktopZoomed(true)}
            onMouseLeave={() => setDesktopZoomed(false)}
          >
            {/* Touch overlay — only on mobile; allows normal scroll when not zoomed */}
            <div
              className="absolute inset-0 z-10 md:hidden"
              style={{ touchAction: isMobileZoomed ? 'none' : 'pan-y' }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            />
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage.id}
                src={activeImage.src}
                alt={activeImage.alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  // Desktop: hover zoom with moving origin
                  ...(typeof window !== 'undefined' && !isTouchDevice()
                    ? {
                        transform: `scale(${desktopZoomed ? 2.5 : 1})`,
                        transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
                        transition: 'transform 0.15s ease-out',
                      }
                    : {
                        // Mobile: center origin + translate for pan, scale for zoom
                        transform: `translate(${mobilePan.x}px, ${mobilePan.y}px) scale(${mobileScale})`,
                        transformOrigin: '50% 50%',
                        // No transition during active touch = instant finger tracking
                        transition: isInteracting ? 'none' : 'transform 0.25s ease-out',
                      }),
                }}
                className="w-full h-full object-contain pointer-events-none"
                loading="lazy"
                draggable={false}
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
