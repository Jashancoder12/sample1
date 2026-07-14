'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, ShoppingBag, Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen relative flex items-center justify-center overflow-hidden px-4">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/20 to-background dark:from-surface-dark dark:via-dark-card dark:to-surface-dark" />

      {/* Decorative Blobs */}
      <div className="blob w-80 h-80 bg-primary/15 -top-24 -left-24" />
      <div className="blob w-96 h-96 bg-gold/10 -bottom-32 -right-32 animation-delay-2000" />
      <div className="blob w-64 h-64 bg-primary-light/15 top-1/4 right-1/4" />

      {/* Floating Sparkles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -25 - i * 5, 0],
            x: [0, i % 2 === 0 ? 20 : -20, 0],
            rotate: [0, 180, 360],
            opacity: [0.15, 0.6, 0.15],
          }}
          transition={{
            duration: 5 + i * 0.7,
            repeat: Infinity,
            delay: i * 0.4,
          }}
          className="absolute pointer-events-none"
          style={{
            top: `${10 + i * 10}%`,
            left: `${5 + i * 12}%`,
          }}
        >
          <Sparkles
            size={10 + i * 3}
            className={i % 3 === 0 ? 'text-primary/25' : i % 3 === 1 ? 'text-gold/25' : 'text-primary-light/25'}
          />
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center max-w-lg">
        {/* 404 Text */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 200,
            damping: 20,
            delay: 0.1,
          }}
          className="mb-6"
        >
          <h1
            className="font-heading text-[8rem] sm:text-[10rem] lg:text-[12rem] font-bold leading-none gradient-text select-none"
            aria-label="404 Error"
          >
            404
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="font-heading text-2xl sm:text-3xl font-bold text-foreground dark:text-white mb-4"
        >
          Page Not Found
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-muted-foreground font-body mb-10 max-w-md mx-auto"
        >
          Oops! The page you&apos;re looking for seems to have disappeared into
          the beauty aisle. Let&apos;s get you back on track.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/"
            className="btn-primary inline-flex items-center gap-2"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Home size={16} />
              Go Home
            </span>
          </Link>
          <Link
            href="/shop"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <ShoppingBag size={16} />
            Browse Shop
          </Link>
        </motion.div>

        {/* Decorative divider below */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 section-divider max-w-xs mx-auto"
        />
      </div>
    </main>
  );
}
