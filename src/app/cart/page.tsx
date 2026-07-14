'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  ChevronRight,
  Home,
  Tag,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const total = useCartStore((s) => s.total());
  const itemCount = useCartStore((s) => s.itemCount());

  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const shippingCost = total >= 75 ? 0 : 5.99;
  const promoDiscount = promoApplied ? total * 0.1 : 0;
  const estimatedTotal = total + shippingCost - promoDiscount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'GLOW10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Invalid promo code. Try GLOW10');
    }
  };

  const categoryEmoji: Record<string, string> = {
    lipsticks: '💄',
    foundation: '✨',
    eyeshadow: '🎨',
    blush: '🌸',
    mascara: '🦋',
    skincare: '🧴',
    brushes: '🖌️',
    perfumes: '🌹',
  };

  return (
    <main className="min-h-screen bg-background dark:bg-surface-dark pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 text-sm font-accent text-muted-foreground mb-8"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="flex items-center gap-1 hover:text-primary transition-colors"
          >
            <Home size={14} />
            Home
          </Link>
          <ChevronRight size={14} />
          <span className="text-foreground dark:text-white font-medium">
            Cart
          </span>
        </motion.nav>

        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10"
        >
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground dark:text-white">
            Shopping{' '}
            <span className="gradient-text">Cart</span>
          </h1>
          {itemCount > 0 && (
            <p className="text-muted-foreground font-accent mt-2">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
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
                <ShoppingBag
                  size={48}
                  className="text-primary/40"
                  strokeWidth={1.5}
                />
              </div>
              {/* Floating sparkles */}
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
              Your cart is empty
            </h2>
            <p className="text-muted-foreground font-body max-w-md mb-8">
              Looks like you haven&apos;t added any beauty essentials yet.
              Explore our collection and find something you love.
            </p>
            <Link
              href="/shop"
              className="btn-primary inline-flex items-center gap-2 relative z-10"
            >
              <span className="relative z-10 flex items-center gap-2">
                Continue Shopping
                <ArrowRight size={16} />
              </span>
            </Link>
          </motion.div>
        ) : (
          /* Cart Content */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence mode="popLayout">
                {items.map((item, index) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="glass-card rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6 hover-glow"
                  >
                    {/* Product Image Placeholder */}
                    <div className="relative w-full sm:w-28 h-40 sm:h-28 rounded-xl overflow-hidden flex-shrink-0">
                      <div
                        className="absolute inset-0"
                        style={{
                          background: item.selectedColor
                            ? `radial-gradient(circle at 50% 40%, ${item.selectedColor.hex}40, transparent 70%), linear-gradient(135deg, #F8E7EC, #FFF0F5)`
                            : 'linear-gradient(135deg, #F8E7EC, #FFF0F5, #FCE4EC)',
                        }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-4xl opacity-50">
                          {categoryEmoji[item.product.category] || '✨'}
                        </span>
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-heading text-base font-semibold text-foreground dark:text-white line-clamp-1">
                          {item.product.name}
                        </h3>
                        {item.selectedColor && (
                          <div className="flex items-center gap-2 mt-1">
                            <span
                              className="w-3 h-3 rounded-full border border-border dark:border-border-dark"
                              style={{
                                backgroundColor: item.selectedColor.hex,
                              }}
                            />
                            <span className="text-xs font-accent text-muted-foreground">
                              {item.selectedColor.name}
                            </span>
                          </div>
                        )}
                        <p className="text-sm text-muted-foreground font-accent mt-1">
                          ${item.product.price.toFixed(2)} each
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-0 rounded-full border border-border dark:border-border-dark overflow-hidden">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                            className="w-9 h-9 flex items-center justify-center hover:bg-secondary dark:hover:bg-dark-card transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-10 text-center font-accent font-medium text-sm text-foreground dark:text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                            }
                            className="w-9 h-9 flex items-center justify-center hover:bg-secondary dark:hover:bg-dark-card transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Item Total */}
                      <div className="text-right sm:min-w-[80px]">
                        <p className="font-heading text-lg font-bold text-foreground dark:text-white">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all self-start sm:self-center"
                        aria-label={`Remove ${item.product.name} from cart`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Right: Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="lg:col-span-1"
            >
              <div className="glass-card rounded-2xl p-6 sticky top-8">
                <h2 className="font-heading text-xl font-bold text-foreground dark:text-white mb-6">
                  Order Summary
                </h2>

                {/* Summary Lines */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm font-accent">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground dark:text-white font-medium">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-accent">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-foreground dark:text-white font-medium">
                      {shippingCost === 0 ? (
                        <span className="text-green-500">Free</span>
                      ) : (
                        `$${shippingCost.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  {shippingCost > 0 && (
                    <p className="text-xs text-primary font-accent">
                      Add ${(75 - total).toFixed(2)} more for free shipping!
                    </p>
                  )}
                  {promoApplied && (
                    <div className="flex justify-between text-sm font-accent">
                      <span className="text-green-500">Promo (10% off)</span>
                      <span className="text-green-500 font-medium">
                        -${promoDiscount.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="section-divider" />
                </div>

                {/* Promo Code */}
                <div className="mb-6">
                  <label className="text-xs font-accent text-muted-foreground mb-2 flex items-center gap-1.5">
                    <Tag size={12} />
                    Promo Code
                  </label>
                  <div className="flex gap-2 mt-1.5">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Enter code"
                      className="flex-1 px-3 py-2 rounded-xl text-sm bg-white dark:bg-dark-card border border-border dark:border-border-dark focus:outline-none focus:border-primary transition-colors font-accent placeholder:text-muted"
                      aria-label="Promo code"
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="px-4 py-2 rounded-xl text-sm font-accent font-medium bg-secondary dark:bg-dark-card text-primary hover:bg-primary hover:text-white transition-all"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-xs text-red-500 mt-1.5 font-accent">
                      {promoError}
                    </p>
                  )}
                  {promoApplied && (
                    <p className="text-xs text-green-500 mt-1.5 font-accent">
                      ✓ Code GLOW10 applied successfully!
                    </p>
                  )}
                </div>

                {/* Estimated Total */}
                <div className="flex justify-between items-center mb-6">
                  <span className="font-heading text-lg font-bold text-foreground dark:text-white">
                    Estimated Total
                  </span>
                  <span className="font-heading text-2xl font-bold gradient-text">
                    ${estimatedTotal.toFixed(2)}
                  </span>
                </div>

                {/* Checkout Button */}
                <Link
                  href="/checkout"
                  className="btn-primary w-full flex items-center justify-center gap-2 text-center"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Proceed to Checkout
                    <ArrowRight size={16} />
                  </span>
                </Link>

                {/* Payment Icons */}
                <div className="flex items-center justify-center gap-4 mt-5 pt-5 border-t border-border dark:border-border-dark">
                  {['Visa', 'Mastercard', 'PayPal'].map((method) => (
                    <span
                      key={method}
                      className="text-xs font-accent text-muted-foreground px-2 py-1 rounded-md bg-white/50 dark:bg-dark-card/50 border border-border dark:border-border-dark"
                    >
                      {method}
                    </span>
                  ))}
                </div>

                {/* Continue Shopping */}
                <Link
                  href="/shop"
                  className="flex items-center justify-center gap-1.5 text-sm font-accent text-primary hover:text-primary-dark transition-colors mt-5"
                >
                  Continue Shopping
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </main>
  );
}
