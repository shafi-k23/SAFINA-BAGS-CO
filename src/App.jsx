import React, { Suspense, lazy, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

// ── Lazy-loaded below-the-fold components ──
// These are split into separate chunks and only downloaded
// after the critical Hero section has rendered.
const MarqueeStats = lazy(() => import('./components/MarqueeStats'));
const Carousel = lazy(() => import('./Carousel'));
const CatalogueHighlight = lazy(() => import('./components/CatalogueHighlight'));
const WhyChoose = lazy(() => import('./components/WhyChoose'));
const Manufacturing = lazy(() => import('./components/Manufacturing'));
const ExtraSections = lazy(() => import('./components/ExtraSections'));
const ContactFAQ = lazy(() => import('./components/ContactFAQ'));
const Footer = lazy(() => import('./components/Footer'));
const FloatingWhatsApp = lazy(() => import('./components/FloatingWhatsApp'));

// Prefetch function removed to defer loading below-the-fold components
function usePrefetchChunks() {
  useEffect(() => {
    // Only prefetch on interaction or idle to save initial bandwidth
    const prefetch = () => {
      import('./components/MarqueeStats');
      import('./Carousel');
      import('./components/CatalogueHighlight');
      import('./components/WhyChoose');
      import('./components/Manufacturing');
      import('./components/ExtraSections');
      import('./components/ContactFAQ');
      import('./components/Footer');
      import('./components/FloatingWhatsApp');
    };
    if ('requestIdleCallback' in window) {
      requestIdleCallback(prefetch);
    } else {
      setTimeout(prefetch, 2000);
    }
  }, []);
}

function App() {
  usePrefetchChunks();
  const [showBelowFold, setShowBelowFold] = React.useState(false);

  useEffect(() => {
    const handleInteraction = () => setShowBelowFold(true);
    window.addEventListener('scroll', handleInteraction, { once: true, passive: true });
    window.addEventListener('mousemove', handleInteraction, { once: true, passive: true });
    window.addEventListener('touchstart', handleInteraction, { once: true, passive: true });
    
    let timeoutId;
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => {
        timeoutId = setTimeout(() => setShowBelowFold(true), 1500);
      });
    } else {
      timeoutId = setTimeout(() => setShowBelowFold(true), 2500);
    }
    
    return () => {
      window.removeEventListener('scroll', handleInteraction);
      window.removeEventListener('mousemove', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="bg-surface dark:bg-[#0a0f0c] text-on-surface dark:text-[#f0f5ee] font-body selection:bg-primary-container selection:text-on-primary-container transition-colors duration-300 min-h-screen">
      <Navbar />
      
      <main className="overflow-x-hidden">
        <Hero />
        {showBelowFold && (
        <Suspense fallback={null}>
          <MarqueeStats />
        
          {/* We will embed the rest of the components incrementally so we don't break the build */}
          <div id="products" className="my-2 md:my-4">
            <Carousel />
          </div>
          <CatalogueHighlight />

          <WhyChoose />
          <Manufacturing />
          <ExtraSections />
          <ContactFAQ />
        </Suspense>
        )}
      </main>

      {showBelowFold && (
      <Suspense fallback={null}>
        <Footer />
        <FloatingWhatsApp />
      </Suspense>
      )}
    </div>
  );
}

export default App;