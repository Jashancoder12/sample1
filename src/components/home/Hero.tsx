'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';

const sparkles = [
  { top: '15%', left: '10%', delay: 0, size: 6 },
  { top: '25%', right: '15%', delay: 0.5, size: 8 },
  { top: '60%', left: '5%', delay: 1.0, size: 5 },
  { top: '70%', right: '8%', delay: 1.5, size: 7 },
  { top: '40%', left: '85%', delay: 0.3, size: 6 },
  { top: '80%', left: '20%', delay: 0.8, size: 5 },
  { top: '10%', right: '30%', delay: 1.2, size: 4 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Hero() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section
      ref={scrollRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-bg"
      aria-label="Hero section"
    >
      {/* Animated blob elements */}
      <div className="blob w-72 h-72 md:w-96 md:h-96 bg-primary/30 top-10 -left-20 animate-blob" />
      <div
        className="blob w-80 h-80 md:w-[28rem] md:h-[28rem] bg-gold/20 top-1/3 -right-24 animate-blob"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="blob w-64 h-64 md:w-80 md:h-80 bg-secondary/40 bottom-10 left-1/3 animate-blob"
        style={{ animationDelay: '4s' }}
      />

      {/* Sparkle particles */}
      {sparkles.map((spark, i) => (
        <div
          key={i}
          className="absolute animate-sparkle pointer-events-none"
          style={{
            top: spark.top,
            left: spark.left,
            right: spark.right,
            animationDelay: `${spark.delay}s`,
          }}
        >
          <Sparkles
            size={spark.size}
            className="text-gold"
            style={{ filter: 'drop-shadow(0 0 4px rgba(212,175,55,0.6))' }}
          />
        </div>
      ))}

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-accent font-medium text-foreground dark:text-white">
                <Sparkles size={14} className="text-gold" />
                New Collection 2025
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6"
            >
              <span className="gradient-text">Beauty That</span>
              <br />
              <span className="gradient-text">Speaks Before</span>
              <br />
              <span className="gradient-text">You Do.</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl font-body text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Discover premium cosmetics crafted to celebrate your individuality
              with timeless elegance.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <Link href="/shop" className="btn-primary relative z-10 font-accent inline-flex items-center gap-2">
                <span className="relative z-10">Shop Now</span>
              </Link>
              <Link href="/collections" className="btn-secondary font-accent inline-flex items-center gap-2">
                Explore Collection
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-8 mt-10 justify-center lg:justify-start"
            >
              {[
                { label: 'Products', value: '200+' },
                { label: 'Happy Clients', value: '50K+' },
                { label: 'Awards', value: '15+' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-heading text-2xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-xs font-accent text-muted-foreground uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Decorative lipstick element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-gold/20 blur-3xl scale-150 animate-pulse-soft" />

              {/* Lipstick body */}
              <div className="relative animate-float" style={{ perspective: '800px' }}>
                {/* Cap */}
                <div className="w-20 h-28 mx-auto rounded-t-2xl bg-gradient-to-b from-gold via-gold-light to-gold shadow-lg shadow-gold/20 relative">
                  <div className="absolute inset-x-2 top-2 bottom-0 rounded-t-xl bg-gradient-to-b from-gold-light/50 to-transparent" />
                  <div className="absolute left-1/2 -translate-x-1/2 top-3 w-1 h-16 bg-white/20 rounded-full" />
                </div>

                {/* Band */}
                <div className="w-22 h-4 mx-auto bg-gradient-to-r from-gold-light via-white/50 to-gold-light border-y border-gold/30" style={{ width: '5.5rem' }} />

                {/* Body */}
                <div className="w-20 h-48 mx-auto bg-gradient-to-b from-primary via-primary to-primary-dark rounded-b-3xl shadow-2xl shadow-primary/30 relative overflow-hidden">
                  {/* Shine effect */}
                  <div className="absolute left-3 top-0 w-2 h-full bg-white/15 rounded-full" />
                  <div className="absolute left-6 top-0 w-0.5 h-full bg-white/10 rounded-full" />

                  {/* Brand text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="font-heading text-white/30 text-xs tracking-[0.3em] uppercase"
                      style={{
                        writingMode: 'vertical-rl',
                        textOrientation: 'mixed',
                      }}
                    >
                      GlowAura
                    </span>
                  </div>
                </div>

                {/* Shadow */}
                <div className="w-16 h-4 mx-auto bg-primary/20 dark:bg-primary/10 rounded-full blur-md mt-4" />
              </div>

              {/* Floating decoration circles */}
              <motion.div
                animate={{ y: [-10, 10], rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }}
                className="absolute -top-8 -right-12 w-16 h-16 rounded-full bg-gradient-to-r from-gold/20 to-primary/20 blur-sm"
              />
              <motion.div
                animate={{ y: [10, -10], rotate: [360, 0] }}
                transition={{ duration: 6, repeat: Infinity, repeatType: 'reverse' }}
                className="absolute -bottom-4 -left-16 w-12 h-12 rounded-full bg-gradient-to-r from-secondary/40 to-gold/20 blur-sm"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToContent}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
        aria-label="Scroll down"
      >
        <span className="text-xs font-accent uppercase tracking-widest">Scroll</span>
        <ChevronDown size={20} className="animate-bounce-soft" />
      </motion.button>
    </section>
  );
}
