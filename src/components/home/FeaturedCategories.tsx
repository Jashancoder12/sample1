'use client';

import Link from 'next/link';
import { motion,type Variants } from 'framer-motion';
import { categories } from '@/data/products';
const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
} satisfies Variants;
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
} satisfies Variants;
export default function FeaturedCategories() {
  return (
    <section className="py-20 md:py-28 relative" aria-labelledby="categories-heading">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <motion.h2
            id="categories-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-3xl md:text-5xl font-bold text-foreground dark:text-white mb-4"
          >
            Explore Our Collections
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 w-24 mx-auto rounded-full gradient-primary"
          />
        </div>

        {/* Category Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {categories.map((category) => (
            <motion.div key={category.id} variants={cardVariants}>
              <Link
                href={`/shop?category=${category.slug}`}
                className="block group"
              >
                <div className="glass-card rounded-2xl p-6 md:p-8 text-center transition-all duration-500 hover:scale-[1.03] hover-glow cursor-pointer relative overflow-hidden">
                  {/* Glow overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Icon */}
                  <div className="relative z-10 mb-4">
                    <span className="text-4xl md:text-5xl block transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1">
                      {category.icon}
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className="relative z-10 font-heading text-base md:text-lg font-semibold text-foreground dark:text-white mb-1 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>

                  {/* Count */}
                  <p className="relative z-10 text-xs font-accent text-muted-foreground uppercase tracking-wider">
                    {category.productCount} Products
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
