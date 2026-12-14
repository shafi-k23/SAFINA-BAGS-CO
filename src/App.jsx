import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { PhoneNav, usePhone } from './components/Phone';
import { Directory } from './components/directory';
import PageTransition from './components/PageTransition';

// Page level lazy loading
const Home = lazy(() => import('./pages/Home'));
const CollectionAndCraft = lazy(() => import('./pages/CollectionAndCraft'));
const Contact = lazy(() => import('./pages/Contact'));
const VideoWatch = lazy(() => import('./pages/VideoWatch'));

// Global components
const Footer = lazy(() => import('./components/Footer'));
const FloatingWhatsApp = lazy(() => import('./components/FloatingWhatsApp'));

function AppContent() {
  const phone=usePhone();
  const [chatOpen,setChatOpen]=React.useState(false);
  const [showBelowFold, setShowBelowFold] = React.useState(false);
  const location = useLocation();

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
    <div className="bg-surface dark:bg-[#0a0f0c] text-on-surface dark:text-[#f0f5ee] font-body selection:bg-primary-container selection:text-on-primary-container transition-colors duration-300 min-h-screen flex flex-col">
      <Directory />
      
      <main className="overflow-x-hidden flex-grow">
        <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
          <PageTransition>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/manufacturing" element={<CollectionAndCraft />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/videos/:slug" element={<VideoWatch />} />
            </Routes>
          </PageTransition>
        </Suspense>
      </main>

      {phone && !chatOpen && <PhoneNav onChat={()=>setChatOpen(true)} />}
      {(showBelowFold || chatOpen) && (
      <Suspense fallback={null}>
        <Footer />
        <FloatingWhatsApp isOpen={chatOpen} setIsOpen={setChatOpen} />
      </Suspense>
      )}
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <Router>
        <AppContent />
      </Router>
    </HelmetProvider>
  );
}

export default App;