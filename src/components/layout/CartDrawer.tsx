'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, Plus, Minus, Tag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

const FREE_SHIPPING_THRESHOLD = 75;
const SHIPPING_COST = 5.99;

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const drawerVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { type: 'spring', damping: 26, stiffness: 250 },
  },
  exit: {
    x: '100%',
    transition: { type: 'spring', damping: 26, stiffness: 250 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.05 * i, type: 'spring', damping: 20 },
  }),
  exit: { opacity: 0, x: -30, transition: { duration: 0.2 } },
};

// Category-based gradient colors for placeholder images
const getCategoryGradient = (category: string, colorHex?: string): string => {
  if (colorHex) {
    return `linear-gradient(135deg, ${colorHex}, ${colorHex}dd)`;
  }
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

export default function CartDrawer() {
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const { items, isOpen, closeCart, removeItem, updateQuantity, total, itemCount } =
    useCartStore();

  const subtotal = total();
  const count = itemCount();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const progressToFreeShipping = Math.min(
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100,
    100
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim()) {
      setPromoApplied(true);
      setTimeout(() => setPromoApplied(false), 3000);
      setPromoCode('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeCart}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-background dark:bg-dark z-50 flex flex-col shadow-2xl"
            role="dialog"
            aria-label="Shopping cart"
            aria-modal="true"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border dark:border-border-dark">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-heading font-bold text-dark dark:text-white">
                  Your Cart
                </h2>
                <span className="text-xs font-accent font-semibold text-white bg-primary rounded-full px-2.5 py-0.5">
                  {count} {count === 1 ? 'item' : 'items'}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={closeCart}
                className="p-2 text-dark/50 dark:text-white/50 hover:text-primary transition-colors rounded-full hover:bg-primary/5"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Content */}
            {count === 0 ? (
              /* Empty State */
              <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', damping: 15 }}
                  className="w-24 h-24 rounded-full bg-secondary dark:bg-primary/10 flex items-center justify-center mb-6"
                >
                  <ShoppingBag className="w-10 h-10 text-primary/50" />
                </motion.div>
                <h3 className="text-xl font-heading font-bold text-dark dark:text-white mb-2">
                  Your cart is empty
                </h3>
                <p className="text-sm font-body text-muted-foreground mb-8 max-w-xs">
                  Discover our luxurious collection and add your favorite beauty essentials.
                </p>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={closeCart}
                >
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 px-8 py-3 gradient-primary text-white font-body font-semibold text-sm rounded-full hover:shadow-lg hover:shadow-primary/25 transition-shadow"
                  >
                    Start Shopping
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.button>
              </div>
            ) : (
              <>
                {/* Free shipping progress */}
                {subtotal < FREE_SHIPPING_THRESHOLD && (
                  <div className="px-6 py-3 bg-secondary/50 dark:bg-primary/5">
                    <p className="text-xs font-body text-dark/70 dark:text-white/70 mb-2">
                      Add{' '}
                      <span className="font-semibold text-primary">
                        ${(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)}
                      </span>{' '}
                      more for free shipping
                    </p>
                    <div className="w-full h-1.5 bg-border dark:bg-border-dark rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progressToFreeShipping}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="h-full gradient-primary rounded-full"
                      />
                    </div>
                  </div>
                )}

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 no-scrollbar">
                  <AnimatePresence mode="popLayout">
                    {items.map((item, i) => (
                      <motion.div
                        key={`${item.product.id}-${item.selectedColor?.hex || 'default'}`}
                        custom={i}
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        layout
                        className="flex gap-4 p-3 rounded-2xl bg-surface dark:bg-dark-card border border-border dark:border-border-dark hover:shadow-md transition-shadow"
                      >
                        {/* Product Image Placeholder */}
                        <div
                          className="w-20 h-20 rounded-xl shrink-0 flex items-center justify-center"
                          style={{
                            background: getCategoryGradient(
                              item.product.category,
                              item.selectedColor?.hex
                            ),
                          }}
                        >
                          <span className="text-white/80 text-2xl">
                            {item.product.category === 'lipsticks'
                              ? '💄'
                              : item.product.category === 'foundation'
                              ? '✨'
                              : item.product.category === 'eyeshadow'
                              ? '👁️'
                              : item.product.category === 'blush'
                              ? '🌸'
                              : item.product.category === 'mascara'
                              ? '🦋'
                              : item.product.category === 'skincare'
                              ? '🧴'
                              : item.product.category === 'brushes'
                              ? '🖌️'
                              : '🌹'}
                          </span>
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-body font-semibold text-dark dark:text-white truncate">
                            {item.product.name}
                          </h4>

                          {/* Color swatch */}
                          {item.selectedColor && (
                            <div className="flex items-center gap-1.5 mt-1">
                              <span
                                className="w-3 h-3 rounded-full border border-border dark:border-border-dark"
                                style={{ backgroundColor: item.selectedColor.hex }}
                              />
                              <span className="text-xs font-body text-muted-foreground">
                                {item.selectedColor.name}
                              </span>
                            </div>
                          )}

                          {/* Quantity & Price */}
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-1">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() =>
                                  updateQuantity(item.product.id, item.quantity - 1)
                                }
                                className="w-7 h-7 rounded-lg bg-secondary dark:bg-white/5 flex items-center justify-center text-dark/70 dark:text-white/70 hover:bg-primary/10 hover:text-primary transition-all"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </motion.button>
                              <span className="w-8 text-center text-sm font-body font-semibold text-dark dark:text-white">
                                {item.quantity}
                              </span>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() =>
                                  updateQuantity(item.product.id, item.quantity + 1)
                                }
                                className="w-7 h-7 rounded-lg bg-secondary dark:bg-white/5 flex items-center justify-center text-dark/70 dark:text-white/70 hover:bg-primary/10 hover:text-primary transition-all"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </motion.button>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="text-sm font-body font-bold text-dark dark:text-white">
                                ${(item.product.price * item.quantity).toFixed(2)}
                              </span>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => removeItem(item.product.id)}
                                className="p-1.5 text-muted hover:text-red-500 transition-colors"
                                aria-label={`Remove ${item.product.name} from cart`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="border-t border-border dark:border-border-dark px-6 py-5 space-y-4 bg-surface/50 dark:bg-dark-card/50">
                  {/* Promo Code */}
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted" />
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Promo code"
                        className="w-full pl-9 pr-3 py-2.5 bg-background dark:bg-dark border border-border dark:border-border-dark rounded-xl text-sm font-body text-dark dark:text-white placeholder:text-muted focus:outline-none focus:border-primary/50 transition-colors"
                        aria-label="Promo code"
                      />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="px-4 py-2.5 text-sm font-body font-semibold text-primary border border-primary/30 rounded-xl hover:bg-primary/5 transition-colors"
                    >
                      {promoApplied ? '✓ Applied' : 'Apply'}
                    </motion.button>
                  </form>

                  {/* Summary */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm font-body">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-dark dark:text-white font-medium">
                        ${subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm font-body">
                      <span className="text-muted-foreground">Shipping</span>
                      <span
                        className={`font-medium ${
                          shipping === 0
                            ? 'text-green-500'
                            : 'text-dark dark:text-white'
                        }`}
                      >
                        {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="h-px bg-border dark:bg-border-dark my-1" />
                    <div className="flex items-center justify-between">
                      <span className="text-base font-body font-semibold text-dark dark:text-white">
                        Total
                      </span>
                      <span className="text-lg font-heading font-bold gradient-text">
                        ${(subtotal + shipping).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3 pt-1">
                    <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                      <Link
                        href="/checkout"
                        onClick={closeCart}
                        className="flex items-center justify-center gap-2 w-full py-3.5 gradient-primary text-white font-body font-semibold text-sm rounded-full hover:shadow-lg hover:shadow-primary/25 transition-shadow"
                      >
                        Proceed to Checkout
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                    <button
                      onClick={closeCart}
                      className="w-full py-3 text-sm font-body font-medium text-muted-foreground hover:text-primary transition-colors text-center"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
