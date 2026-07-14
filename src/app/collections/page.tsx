'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { categories } from '@/data/products';

const featuredCollections = [
  {
    id: 'summer-radiance',
    name: 'Summer Radiance',
    description:
      'Sun-kissed shades and luminous formulas to capture the warmth of golden hour. Embrace radiant beauty all season long.',
    gradient: 'from-amber-400 via-orange-300 to-yellow-200',
    darkGradient: 'dark:from-amber-900/60 dark:via-orange-900/40 dark:to-yellow-900/30',
    accentColor: 'text-amber-700 dark:text-amber-300',
    btnStyle:
      'bg-amber-500 hover:bg-amber-600 text-white shadow-lg shadow-amber-500/25',
  },
  {
    id: 'midnight-glamour',
    name: 'Midnight Glamour',
    description:
      'Deep, dramatic hues inspired by starlit evenings. Bold pigments and sultry finishes for unforgettable nights.',
    gradient: 'from-purple-900 via-indigo-800 to-slate-900',
    darkGradient: 'dark:from-purple-950 dark:via-indigo-950 dark:to-slate-950',
    accentColor: 'text-purple-200',
    btnStyle:
      'bg-purple-500 hover:bg-purple-600 text-white shadow-lg shadow-purple-500/25',
  },
  {
    id: 'natural-beauty',
    name: 'Natural Beauty',
    description:
      'Effortless elegance with clean, earthy tones. Lightweight formulas infused with botanical extracts for a fresh, dewy glow.',
    gradient: 'from-emerald-200 via-green-100 to-cream',
    darkGradient: 'dark:from-emerald-900/50 dark:via-green-900/30 dark:to-stone-900/40',
    accentColor: 'text-emerald-700 dark:text-emerald-300',
    btnStyle:
      'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/25',
  },
];

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-background dark:bg-surface-dark pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <Sparkles size={20} className="text-gold" />
            <span className="text-sm font-accent uppercase tracking-widest text-primary">
              Curated for You
            </span>
            <Sparkles size={20} className="text-gold" />
          </motion.div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-foreground dark:text-white mb-4">
            Our{' '}
            <span className="gradient-text">Collections</span>
          </h1>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto text-base">
            Discover thoughtfully curated collections that celebrate every
            facet of beauty. From sun-drenched radiance to mysterious evening
            allure.
          </p>
        </motion.div>

        {/* Featured Collections */}
        <section className="mb-24 space-y-8">
          {featuredCollections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div
                className={`relative rounded-3xl overflow-hidden bg-gradient-to-r ${collection.gradient} ${collection.darkGradient} min-h-[320px] sm:min-h-[360px] group`}
              >
                {/* Decorative elements */}
                <div className="absolute inset-0 overflow-hidden">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 30,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-white/10 blur-2xl"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 25,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white/10 blur-2xl"
                  />
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-center h-full p-8 sm:p-12 lg:p-16 max-w-2xl">
                  <motion.span
                    className={`text-xs font-accent uppercase tracking-widest mb-3 ${
                      collection.id === 'midnight-glamour'
                        ? 'text-purple-300'
                        : collection.accentColor
                    }`}
                  >
                    Featured Collection
                  </motion.span>
                  <h2
                    className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
                      collection.id === 'midnight-glamour'
                        ? 'text-white'
                        : 'text-foreground dark:text-white'
                    }`}
                  >
                    {collection.name}
                  </h2>
                  <p
                    className={`font-body text-sm sm:text-base mb-8 max-w-lg ${
                      collection.id === 'midnight-glamour'
                        ? 'text-purple-100/80'
                        : 'text-foreground/70 dark:text-white/70'
                    }`}
                  >
                    {collection.description}
                  </p>
                  <div>
                    <Link
                      href={`/shop?collection=${collection.id}`}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-accent font-medium text-sm transition-all duration-300 hover:translate-y-[-2px] ${collection.btnStyle}`}
                    >
                      Shop Collection
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </section>

        {/* Category Grid */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl font-bold text-foreground dark:text-white mb-3">
              Shop by{' '}
              <span className="gradient-text">Category</span>
            </h2>
            <p className="text-muted-foreground font-body">
              Browse our full range of luxury beauty products
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Link href={`/shop?category=${category.slug}`}>
                  <motion.div
                    whileHover={{ y: -6, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="glass-card rounded-2xl p-6 text-center hover-glow transition-all duration-300 group cursor-pointer h-full"
                  >
                    <div className="w-16 h-16 rounded-full bg-secondary/50 dark:bg-dark-card flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-3xl">{category.icon}</span>
                    </div>
                    <h3 className="font-heading text-base font-semibold text-foreground dark:text-white mb-1 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-xs text-muted-foreground font-accent line-clamp-2 mb-2">
                      {category.description}
                    </p>
                    <span className="text-xs font-accent text-primary font-medium">
                      {category.productCount} products
                    </span>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
