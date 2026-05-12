import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { animate, AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { mobileMenuOverlay, mobileMenuDrawer, mobileMenuStagger, mobileMenuItem } from '../utils/motion';

const prefetchRoute = (path) => {
  if (path === '/') import('../pages/Home');
  else if (path === '/manufacturing') import('../pages/CollectionAndCraft');
  else if (path === '/contact') import('../pages/Contact');
};

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Default to light mode unless the user explicitly chose dark mode previously
    if (localStorage.getItem('color-theme') === 'dark') {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    }
  }, []);

  // Close mobile menu and manage body scroll
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('color-theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('color-theme', 'dark');
    }
    setIsDark(!isDark);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products & Manufacturing', path: '/manufacturing' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <nav
        className="navbar-enter fixed top-0 z-50 flex items-center justify-between w-full px-4 sm:px-6 md:px-12 py-3 md:py-4 backdrop-blur-md bg-[#faf8f4]/90 dark:bg-[#0a0f0c]/90 transition-colors duration-500 will-change-transform"
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            aria-label="Menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#1a2a22] dark:text-[#eaf0e7] hover:text-primary transition-colors flex items-center justify-center p-1 relative w-[28px] h-[28px]"
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: -90 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, rotate: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                  className="absolute"
                >
                  <X size={28} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: 90 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, rotate: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.2 }}
                  className="absolute"
                >
                  <Menu size={28} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
          <Link
            to="/"
            aria-label="Home"
            className="flex items-center gap-1.5 sm:gap-3 hover:opacity-80 transition-opacity"
          >
            <img
              src="/images/logo.webp"
              srcSet="/images/logo-64.webp 64w, /images/logo-128.webp 128w, /images/logo-256.webp 256w"
              sizes="(min-width: 768px) 120px, 96px"
              alt="Safina Bags Co. Logo"
              className="h-6 sm:h-8 md:h-10 w-auto dark:invert transition-all"
              width="120"
              height="40"
              decoding="async"
            />
            <span className="text-[17px] sm:text-lg md:text-xl tracking-tighter font-serif font-headline text-[#1a2a22] dark:text-[#faf8f4] whitespace-nowrap">
              Safina Bags Co.
            </span>
          </Link>
        </div>

        <div className="items-center hidden space-x-12 md:flex">
          {navLinks.map((item) => (
              <Link
              key={item.name}
              to={item.path}
              onMouseEnter={() => prefetchRoute(item.path)}
              className={`text-[#2c3e2d] dark:text-[#8a9589]/70 font-sans font-body text-sm transition-colors duration-500 capitalize ${location.pathname === item.path ? 'font-bold text-[#1a2a22] dark:text-[#ffffff]' : 'hover:text-[#1a2a22] dark:hover:text-[#ffffff]'}`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden space-x-4 md:flex items-center">
          <button
            type="button"
            onClick={toggleTheme}
            className="text-[#1a2a22] dark:text-[#ffffff] hover:text-primary transition-colors pr-2 flex items-center justify-center"
            aria-label="Toggle Dark Mode"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Link
            to="/contact"
            onMouseEnter={() => prefetchRoute('/contact')}
            className="px-8 py-3 text-sm tracking-widest uppercase transition-opacity bg-primary text-on-primary font-label hover:opacity-90 rounded-md inline-block w-fit bg-[#2c3e2d] text-white dark:bg-[#c5d5bf] dark:text-[#1a2a22]"
          >
            Request Quote
          </Link>
        </div>

        {/* Mobile Extra Controls */}
        <div className="flex md:hidden items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="text-[#1a2a22] dark:text-[#eaf0e7] flex items-center justify-center p-1 transition-colors"
            aria-label="Toggle Dark Mode"
          >
            {isDark ? <Sun size={24} /> : <Moon size={24} />}
          </button>
          <Link
            to="/contact"
            onMouseEnter={() => prefetchRoute('/contact')}
            className="px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs tracking-widest uppercase transition-opacity text-on-primary font-label hover:opacity-90 rounded bg-[#2c3e2d] dark:bg-[#c5d5bf] dark:text-[#1a2a22] text-[#f0f5ee] whitespace-nowrap"
          >
            Quote
          </Link>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            variants={prefersReducedMotion ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } } : mobileMenuOverlay}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 z-40 bg-black/20 dark:bg-black/40 backdrop-blur-sm md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              variants={prefersReducedMotion ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } } : mobileMenuDrawer}
              initial="initial"
              animate="animate"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="absolute left-0 top-0 bottom-0 w-3/4 max-w-sm bg-[#faf8f4] pt-24 px-8 dark:bg-[#0a0f0c] shadow-2xl overflow-y-auto will-change-transform border-r border-[#1a2a22]/5 dark:border-white/5"
            >
              <motion.div 
                className="flex flex-col space-y-8"
                variants={prefersReducedMotion ? { animate: { transition: { staggerChildren: 0 } } } : mobileMenuStagger}
              >
                {navLinks.map((item) => (
                  <motion.div key={item.name} variants={prefersReducedMotion ? { initial: { opacity: 0 }, animate: { opacity: 1 } } : mobileMenuItem}>
                    <Link
                      to={item.path}
                      onMouseEnter={() => prefetchRoute(item.path)}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block w-full text-left text-2xl font-headline transition-colors capitalize ${location.pathname === item.path ? 'text-[#1a2a22] dark:text-white font-bold' : 'text-[#2c3e2d] dark:text-[#8a9589]'}`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
