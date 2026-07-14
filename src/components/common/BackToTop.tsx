'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center
                     shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35
                     transition-shadow duration-300 cursor-pointer group"
          style={{
            background: 'linear-gradient(135deg, #E91E63, #C2185B)',
          }}
          aria-label="Scroll to top"
        >
          <ArrowUp
            className="w-5 h-5 text-white transition-transform duration-300 group-hover:-translate-y-0.5"
            strokeWidth={2.5}
          />

          {/* Glow ring on hover */}
          <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100
                           transition-opacity duration-300 pointer-events-none"
            style={{
              boxShadow: '0 0 20px rgba(233, 30, 99, 0.4), 0 0 40px rgba(233, 30, 99, 0.15)',
            }}
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
