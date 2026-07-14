'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center
                     bg-background dark:bg-[#0A0A0A]"
        >
          {/* Decorative background gradient blobs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-[100px] opacity-20"
              style={{ background: '#E91E63' }}
            />
            <div
              className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full blur-[100px] opacity-15"
              style={{ background: '#D4AF37' }}
            />
          </div>

          {/* Logo */}
          <motion.div
            animate={{
              opacity: [0.6, 1, 0.6],
              scale: [0.98, 1.02, 0.98],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative"
          >
            <h1 className="font-heading text-5xl md:text-6xl font-bold tracking-tight">
              <span className="gradient-text">GlowAura</span>
            </h1>
            <p className="text-center font-accent text-xs tracking-[0.3em] uppercase text-muted-foreground mt-1">
              Cosmetics
            </p>
          </motion.div>

          {/* Three dots loading indicator */}
          <div className="flex items-center gap-2 mt-10">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -8, 0],
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.15,
                  ease: 'easeInOut',
                }}
                className="w-2 h-2 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, #E91E63, #D4AF37)',
                }}
              />
            ))}
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-6 text-sm text-muted-foreground font-body tracking-wide"
          >
            Preparing your beauty experience...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
