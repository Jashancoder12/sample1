'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';

const colorOptions = [
  {
    name: 'Rose Velvet',
    gradient: 'linear-gradient(135deg, #E91E63, #C2185B, #AD1457)',
    glow: 'rgba(233, 30, 99, 0.3)',
  },
  {
    name: 'Golden Hour',
    gradient: 'linear-gradient(135deg, #D4AF37, #E6C95A, #B8962E)',
    glow: 'rgba(212, 175, 55, 0.3)',
  },
  {
    name: 'Midnight Orchid',
    gradient: 'linear-gradient(135deg, #9C27B0, #7B1FA2, #6A1B9A)',
    glow: 'rgba(156, 39, 176, 0.3)',
  },
];

export default function ProductShowcase3D() {
  const [selectedColor, setSelectedColor] = useState(0);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const x = ((e.clientY - centerY) / (rect.height / 2)) * -15;
      const y = ((e.clientX - centerX) / (rect.width / 2)) * 15;
      setRotation({ x, y });
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setRotation({ x: 0, y: 0 });
  }, []);

  return (
    <section
      className="py-20 md:py-28 relative overflow-hidden bg-gradient-to-b from-dark via-dark-lighter to-dark"
      aria-labelledby="showcase-3d-heading"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[100px] opacity-20"
          style={{ background: colorOptions[selectedColor].gradient }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[80px] opacity-15"
          style={{ background: colorOptions[selectedColor].gradient }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block font-accent text-sm uppercase tracking-widest text-gold font-medium mb-4"
          >
            Interactive Experience
          </motion.span>
          <motion.h2
            id="showcase-3d-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Experience Our Products in 3D
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 font-body max-w-lg mx-auto"
          >
            Move your cursor over the product to explore it from every angle
          </motion.p>
        </div>

        {/* 3D Showcase Area */}
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative w-full max-w-md aspect-square flex items-center justify-center cursor-grab"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: '1200px' }}
          >
            {/* Rotating product card */}
            <div
              className="w-64 h-80 md:w-72 md:h-96 rounded-3xl relative transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Main face */}
              <div
                className="absolute inset-0 rounded-3xl shadow-2xl overflow-hidden border border-white/10"
                style={{
                  background: colorOptions[selectedColor].gradient,
                  boxShadow: `0 25px 80px ${colorOptions[selectedColor].glow}, 0 0 0 1px rgba(255,255,255,0.1) inset`,
                }}
              >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10" />
                <div className="absolute left-6 top-0 w-px h-full bg-white/15" />
                <div className="absolute left-10 top-0 w-px h-full bg-white/5" />

                {/* Product content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white">
                  {/* Logo */}
                  <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center mb-6 border border-white/20">
                    <span className="font-heading text-2xl font-bold">G</span>
                  </div>

                  <span className="font-accent text-xs uppercase tracking-[0.3em] text-white/60 mb-2">
                    GlowAura
                  </span>
                  <span className="font-heading text-xl font-semibold text-center mb-1">
                    {colorOptions[selectedColor].name}
                  </span>
                  <span className="font-accent text-xs text-white/50 uppercase tracking-wider">
                    Limited Edition
                  </span>

                  {/* Decorative line */}
                  <div className="mt-6 w-12 h-px bg-white/30" />

                  {/* Product code */}
                  <span className="mt-4 font-accent text-[10px] text-white/30 uppercase tracking-[0.5em]">
                    Premium
                  </span>
                </div>

                {/* Bottom reflection */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Edge highlight (right) */}
              <div
                className="absolute top-2 -right-1 w-1 h-[calc(100%-16px)] rounded-full bg-white/10"
                style={{ transform: 'translateZ(-2px)' }}
              />
            </div>

            {/* Shadow below card */}
            <div
              className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-8 rounded-full blur-xl opacity-30"
              style={{ background: colorOptions[selectedColor].gradient }}
            />
          </motion.div>

          {/* Color options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-6 mt-10"
          >
            {colorOptions.map((color, i) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(i)}
                className={`flex flex-col items-center gap-2 group transition-all ${
                  selectedColor === i ? 'scale-110' : 'opacity-60 hover:opacity-90'
                }`}
                aria-label={`Select ${color.name}`}
              >
                <div
                  className={`w-8 h-8 rounded-full transition-all duration-300 ${
                    selectedColor === i
                      ? 'ring-2 ring-white ring-offset-2 ring-offset-dark'
                      : 'ring-1 ring-white/20'
                  }`}
                  style={{ background: color.gradient }}
                />
                <span className="font-accent text-xs text-gray-400 group-hover:text-white transition-colors">
                  {color.name}
                </span>
              </button>
            ))}
          </motion.div>

          {/* Instructions */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex items-center gap-6 mt-8"
          >
            <span className="flex items-center gap-2 text-xs font-accent text-gray-500 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              Move cursor to rotate
            </span>
            <span className="flex items-center gap-2 text-xs font-accent text-gray-500 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Click colors to change
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
