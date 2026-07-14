'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, TrendingUp, ArrowRight } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';
import { products } from '@/data/products';
import type { Product } from '@/types';

const recentSearches = ['Lipstick', 'Serum', 'Foundation', 'Mascara'];

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const contentVariants = {
  hidden: { opacity: 0, scale: 0.95, y: -20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', damping: 25, stiffness: 250, delay: 0.1 },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -20,
    transition: { duration: 0.2 },
  },
};

const resultItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 * i, type: 'spring', damping: 20 },
  }),
};

// Category-based gradient colors for placeholder images
const getCategoryGradient = (category: string): string => {
  const gradients: Record<string, string> = {
    lipsticks: 'linear-gradient(135deg, #E91E63, #C2185B)',
    foundation: 'linear-gradient(135deg, #F0D5B8, #D4A574)',
    eyeshadow: 'linear-gradient(135deg, #D4AF37, #B8962E)',
    blush: 'linear-gradient(135deg, #F48FB1, #E57373)',
    mascara: 'linear-gradient(135deg, #1F1F1F, #424242)',
    skincare: 'linear-gradient(135deg, #A5D6A7, #81C784)',
    brushes: 'linear-gradient(135deg, #D4AF37, #E6C95A)',
    perfumes: 'linear-gradient(135deg, #CE93D8, #AB47BC)',
  };
  return gradients[category] || 'linear-gradient(135deg, #E91E63, #D4AF37)';
};

const getCategoryLabel = (category: string): string => {
  const labels: Record<string, string> = {
    lipsticks: 'Lips',
    foundation: 'Face',
    eyeshadow: 'Eyes',
    blush: 'Cheeks',
    mascara: 'Eyes',
    skincare: 'Skincare',
    brushes: 'Tools',
    perfumes: 'Fragrance',
  };
  return labels[category] || category;
};

export default function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useUIStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // Debounced search
  const performSearch = useCallback((searchQuery: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!searchQuery.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    debounceRef.current = setTimeout(() => {
      const q = searchQuery.toLowerCase().trim();
      const filtered = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.subcategory?.toLowerCase().includes(q) ||
          p.colors?.some((c) => c.name.toLowerCase().includes(q))
      );
      setResults(filtered);
      setHasSearched(true);
    }, 300);
  }, []);

  useEffect(() => {
    performSearch(query);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query, performSearch]);

  // Focus input when overlay opens
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 200);
    } else {
      setQuery('');
      setResults([]);
      setHasSearched(false);
    }
  }, [isSearchOpen]);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        closeSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, closeSearch]);

  // Prevent body scroll when open
  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isSearchOpen]);

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 bg-background/95 dark:bg-dark/95 backdrop-blur-xl"
          role="dialog"
          aria-label="Search products"
          aria-modal="true"
        >
          {/* Close Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 0.2 } }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={closeSearch}
            className="absolute top-6 right-6 p-3 text-dark/50 dark:text-white/50 hover:text-primary transition-colors rounded-full hover:bg-primary/5"
            aria-label="Close search"
          >
            <X className="w-6 h-6" />
          </motion.button>

          {/* Content */}
          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="max-w-3xl mx-auto px-4 sm:px-6 pt-24 pb-8 h-full flex flex-col"
          >
            {/* Search Input */}
            <div className="relative mb-8">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for products, categories..."
                className="w-full pl-14 pr-12 py-5 bg-surface dark:bg-dark-card border border-border dark:border-border-dark rounded-2xl text-xl font-body text-dark dark:text-white placeholder:text-muted focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all shadow-lg shadow-primary/5"
                aria-label="Search products"
              />
              {query && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  onClick={() => setQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-muted hover:text-primary transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              )}
            </div>

            {/* Recent Searches / Suggestions */}
            {!hasSearched && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <h3 className="text-sm font-accent font-semibold uppercase tracking-wider text-muted-foreground">
                    Popular Searches
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((suggestion) => (
                    <motion.button
                      key={suggestion}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="px-5 py-2.5 bg-surface dark:bg-dark-card border border-border dark:border-border-dark rounded-full text-sm font-body text-dark/70 dark:text-white/70 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all"
                    >
                      {suggestion}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Results */}
            <div className="flex-1 overflow-y-auto no-scrollbar">
              {hasSearched && results.length > 0 && (
                <div>
                  <p className="text-sm font-body text-muted-foreground mb-4">
                    Found{' '}
                    <span className="font-semibold text-dark dark:text-white">
                      {results.length}
                    </span>{' '}
                    {results.length === 1 ? 'result' : 'results'} for &ldquo;
                    <span className="text-primary font-medium">{query}</span>
                    &rdquo;
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {results.map((product, i) => (
                      <motion.div
                        key={product.id}
                        custom={i}
                        variants={resultItemVariants}
                        initial="hidden"
                        animate="visible"
                      >
                        <Link
                          href={`/shop/${product.slug}`}
                          onClick={closeSearch}
                          className="group flex gap-4 p-4 rounded-2xl bg-surface dark:bg-dark-card border border-border dark:border-border-dark hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all"
                        >
                          {/* Product Image Placeholder */}
                          <div
                            className="w-20 h-20 rounded-xl shrink-0 flex items-center justify-center relative overflow-hidden"
                            style={{
                              background: getCategoryGradient(product.category),
                            }}
                          >
                            <span className="text-white/80 text-2xl relative z-10">
                              {product.category === 'lipsticks'
                                ? '💄'
                                : product.category === 'foundation'
                                ? '✨'
                                : product.category === 'eyeshadow'
                                ? '👁️'
                                : product.category === 'blush'
                                ? '🌸'
                                : product.category === 'mascara'
                                ? '🦋'
                                : product.category === 'skincare'
                                ? '🧴'
                                : product.category === 'brushes'
                                ? '🖌️'
                                : '🌹'}
                            </span>
                            {/* Hover shimmer */}
                            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
                          </div>

                          {/* Product Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <h4 className="text-sm font-body font-semibold text-dark dark:text-white group-hover:text-primary transition-colors truncate">
                                {product.name}
                              </h4>
                              <ArrowRight className="w-4 h-4 text-muted opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5" />
                            </div>
                            <p className="text-xs font-accent text-primary/70 uppercase tracking-wider mb-1.5">
                              {getCategoryLabel(product.category)}
                            </p>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-body font-bold text-dark dark:text-white">
                                ${product.price.toFixed(2)}
                              </span>
                              {product.originalPrice && (
                                <span className="text-xs font-body text-muted line-through">
                                  ${product.originalPrice.toFixed(2)}
                                </span>
                              )}
                              {product.badge && (
                                <span
                                  className={`text-[10px] font-accent font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                    product.badge === 'new'
                                      ? 'bg-primary/10 text-primary'
                                      : product.badge === 'bestseller'
                                      ? 'bg-gold/10 text-gold'
                                      : product.badge === 'sale'
                                      ? 'bg-red-500/10 text-red-500'
                                      : 'bg-purple-500/10 text-purple-500'
                                  }`}
                                >
                                  {product.badge}
                                </span>
                              )}
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Empty state */}
              {hasSearched && results.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-20"
                >
                  <div className="w-20 h-20 rounded-full bg-secondary dark:bg-primary/10 flex items-center justify-center mb-6">
                    <Search className="w-8 h-8 text-primary/40" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-dark dark:text-white mb-2">
                    No results found
                  </h3>
                  <p className="text-sm font-body text-muted-foreground max-w-sm mb-6">
                    We couldn&apos;t find anything matching &ldquo;
                    <span className="text-primary font-medium">{query}</span>
                    &rdquo;. Try a different search term or browse our collections.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeSearch}
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-body font-semibold text-primary border border-primary/30 rounded-full hover:bg-primary/5 transition-colors"
                  >
                    Browse All Products
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              )}
            </div>

            {/* Keyboard hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-4 pt-4 border-t border-border dark:border-border-dark flex items-center justify-center gap-4"
            >
              <span className="flex items-center gap-1.5 text-xs font-body text-muted">
                <kbd className="px-1.5 py-0.5 bg-surface dark:bg-dark-card border border-border dark:border-border-dark rounded text-[10px] font-mono">
                  ESC
                </kbd>
                to close
              </span>
              <span className="flex items-center gap-1.5 text-xs font-body text-muted">
                <kbd className="px-1.5 py-0.5 bg-surface dark:bg-dark-card border border-border dark:border-border-dark rounded text-[10px] font-mono">
                  ↵
                </kbd>
                to search
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
