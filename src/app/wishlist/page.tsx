'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCartStore } from '@/store/useCartStore';
import ProductCard from '@/components/ui/ProductCard';

export default function WishlistPage() {
  const items = useWishlistStore((s) => s.items);
  const clearWishlist = useWishlistStore((s) => s.clearWishlist);
  const addToCart = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const handleAddAllToCart = () => {
    items.forEach((item) => {
      addToCart(item, item.colors?.[0]);
    });
    openCart();
  };

  return (
    <main className="min-h-screen bg-background dark:bg-surface-dark pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart
                size={32}
                className="text-primary fill-primary/20"
                strokeWidth={1.5}
              />
            </motion.div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground dark:text-white">
              My{' '}
              <span className="gradient-text">Wishlist</span>
            </h1>
          </div>
          {items.length > 0 && (
            <p className="text-muted-foreground font-accent">
              {items.length} {items.length === 1 ? 'item' : 'items'} saved
            </p>
          )}
        </motion.div>

        {/* Empty State */}
        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="relative mb-8">
              <div className="w-32 h-32 rounded-full bg-secondary/50 dark:bg-dark-card flex items-center justify-center">
                <Heart
                  size={48}
                  className="text-primary/40"
                  strokeWidth={1.5}
                />
              </div>
              <motion.div
                animate={{ y: [-5, 5, -5], rotate: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-2 -right-2"
              >
                <Sparkles size={20} className="text-gold" />
              </motion.div>
              <motion.div
                animate={{ y: [5, -5, 5], rotate: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-1 -left-3"
              >
                <Sparkles size={16} className="text-primary-light" />
              </motion.div>
            </div>
            <h2 className="font-heading text-2xl font-semibold text-foreground dark:text-white mb-3">
              Your wishlist is empty
            </h2>
            <p className="text-muted-foreground font-body max-w-md mb-8">
              Start saving your favorite beauty products. Tap the heart icon on
              any product to add it here.
            </p>
            <Link
              href="/shop"
              className="btn-primary inline-flex items-center gap-2"
            >
              <span className="relative z-10 flex items-center gap-2">
                Discover Products
                <ArrowRight size={16} />
              </span>
            </Link>
          </motion.div>
        ) : (
          <>
            {/* Action Bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8"
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={handleAddAllToCart}
                  className="btn-primary inline-flex items-center gap-2 text-sm"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <ShoppingBag size={16} />
                    Add All to Cart
                  </span>
                </button>
                <button
                  onClick={clearWishlist}
                  className="btn-secondary text-sm px-4 py-2"
                >
                  Clear Wishlist
                </button>
              </div>
              <p className="text-sm font-accent text-muted-foreground">
                {items.length} {items.length === 1 ? 'product' : 'products'}
              </p>
            </motion.div>

            {/* Product Grid */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.1,
                  },
                },
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {items.map((product, index) => (
                <motion.div
                  key={product.id}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <ProductCard product={product} index={index} />
                </motion.div>
              ))}
            </motion.div>
          </>
        )}
      </div>
    </main>
  );
}
