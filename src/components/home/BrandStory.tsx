'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const badges = [
  { text: 'Cruelty Free', emoji: '🐰' },
  { text: 'Natural Ingredients', emoji: '🌿' },
  { text: 'Sustainable', emoji: '♻️' },
  { text: 'Dermatologist Tested', emoji: '✅' },
];

export default function BrandStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const yLeft = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yRight = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 relative overflow-hidden"
      aria-labelledby="brand-story-heading"
    >
      {/* Background accents */}
      <div className="blob w-96 h-96 bg-primary/10 -top-20 -right-20" />
      <div className="blob w-80 h-80 bg-gold/10 -bottom-20 -left-20" style={{ animationDelay: '3s' }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text content */}
          <motion.div style={{ y: yLeft }}>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-block font-accent text-sm uppercase tracking-widest text-gold font-medium mb-4"
            >
              Our Story
            </motion.span>

            <motion.h2
              id="brand-story-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-3xl md:text-5xl font-bold text-foreground dark:text-white mb-6"
            >
              The GlowAura Story
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 text-muted-foreground font-body leading-relaxed mb-8"
            >
              <p>
                Born from a passion for celebrating individuality, GlowAura was founded
                with a simple belief: every person deserves to feel extraordinary. Our
                luxury cosmetics are crafted with the finest natural ingredients,
                ethically sourced from around the world.
              </p>
              <p>
                Each product in our collection is a testament to our commitment to
                quality, sustainability, and timeless beauty. From our velvety lipsticks
                to our nourishing skincare, every formula is perfected through years
                of research and artistry.
              </p>
              <p>
                We believe beauty should never come at the cost of our planet. That&apos;s
                why every GlowAura product is cruelty-free, sustainably packaged, and
                formulated with clean, dermatologist-tested ingredients.
              </p>
            </motion.div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-3"
            >
              {badges.map((badge, i) => (
                <motion.div
                  key={badge.text}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  className="glass-card rounded-xl px-4 py-3 flex items-center gap-3 hover-glow transition-all hover:scale-[1.02]"
                >
                  <span className="text-2xl">{badge.emoji}</span>
                  <span className="font-accent text-sm font-medium text-foreground dark:text-white">
                    {badge.text}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Decorative element */}
          <motion.div style={{ y: yRight }} className="flex justify-center">
            <div className="relative w-full max-w-md aspect-[3/4]">
              {/* Main gradient card */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-secondary via-pink-100 to-gold/20 dark:from-dark-card dark:via-dark-lighter dark:to-primary/10 overflow-hidden shadow-2xl shadow-primary/10">
                {/* Glassmorphism overlay */}
                <div className="absolute inset-4 rounded-2xl glass flex flex-col items-center justify-center p-8">
                  {/* Brand symbol */}
                  <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mb-6 shadow-lg shadow-primary/30">
                    <span className="font-heading text-3xl font-bold text-white">G</span>
                  </div>

                  {/* Quote */}
                  <blockquote className="text-center">
                    <p className="font-heading text-xl md:text-2xl font-semibold text-foreground dark:text-white italic leading-relaxed mb-4">
                      &ldquo;Beauty is not about perfection. It&apos;s about celebrating
                      who you are.&rdquo;
                    </p>
                    <footer className="font-accent text-sm text-muted-foreground">
                      — GlowAura Philosophy
                    </footer>
                  </blockquote>

                  {/* Decorative line */}
                  <div className="mt-6 h-0.5 w-16 rounded-full gradient-gold" />
                </div>
              </div>

              {/* Floating accent shapes */}
              <motion.div
                animate={{ y: [-15, 15], rotate: [0, 10] }}
                transition={{ duration: 5, repeat: Infinity, repeatType: 'reverse' }}
                className="absolute -top-6 -right-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-gold/30 to-gold-light/20 blur-sm"
              />
              <motion.div
                animate={{ y: [10, -10], rotate: [0, -10] }}
                transition={{ duration: 7, repeat: Infinity, repeatType: 'reverse' }}
                className="absolute -bottom-6 -left-6 w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/30 blur-sm"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
