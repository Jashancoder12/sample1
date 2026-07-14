'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  ChevronRight,
  Leaf,
  ChevronDown,
  ThumbsUp,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { Product, Review } from '@/types';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import ProductCard from '@/components/ui/ProductCard';

// ─── Types ──────────────────────────────────────────────
interface Props {
  product: Product;
  productReviews: Review[];
  relatedProducts: Product[];
}

type Tab = 'description' | 'ingredients' | 'howToUse' | 'reviews' | 'faq';

// ─── FAQ data ───────────────────────────────────────────
const faqItems = [
  {
    q: 'Is this product cruelty-free?',
    a: 'Yes! All GlowAura products are 100% cruelty-free. We never test on animals and are certified by Leaping Bunny.',
  },
  {
    q: 'What is the shelf life?',
    a: 'Our products have a shelf life of 24 months from the date of manufacture. Once opened, we recommend using within 12 months.',
  },
  {
    q: 'Can I return this product?',
    a: 'Absolutely. We offer a 30-day satisfaction guarantee. If you are not happy, return the product (opened or unopened) for a full refund.',
  },
  {
    q: 'Is this suitable for sensitive skin?',
    a: 'Our formulas are dermatologist-tested and hypoallergenic. However, we always recommend doing a patch test before first use.',
  },
  {
    q: 'Do you offer international shipping?',
    a: 'Yes, we ship to over 50 countries worldwide. Standard international delivery takes 7-14 business days.',
  },
];

// ─── Category emoji map ─────────────────────────────────
const catEmoji: Record<string, string> = {
  lipsticks: '💄',
  foundation: '✨',
  eyeshadow: '🎨',
  blush: '🌸',
  mascara: '🦋',
  skincare: '🧴',
  brushes: '🖌️',
  perfumes: '🌹',
};

// ─── Main Component ─────────────────────────────────────
export default function ProductDetailClient({
  product,
  productReviews,
  relatedProducts,
}: Props) {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<Tab>('description');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedThumb, setSelectedThumb] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(product.id));

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  const handleAddToCart = () => {
    const color = product.colors?.[selectedColorIndex];
    for (let i = 0; i < quantity; i++) {
      addItem(product, color);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
    openCart();
  };

  const categoryLabel =
    product.category.charAt(0).toUpperCase() + product.category.slice(1);

  const tabs: { id: Tab; label: string }[] = [
    { id: 'description', label: 'Description' },
    { id: 'ingredients', label: 'Ingredients' },
    { id: 'howToUse', label: 'How to Use' },
    { id: 'reviews', label: `Reviews (${productReviews.length})` },
    { id: 'faq', label: 'FAQ' },
  ];

  // Gradient colors for the image area based on product color
  const mainGradient = product.colors?.[selectedColorIndex]?.hex ?? '#E91E63';

  return (
    <div className="min-h-screen">
      {/* ── Breadcrumb ──────────────────────────────────── */}
      <div className="bg-secondary/30 dark:bg-dark-card/30 border-b border-border/50 dark:border-border-dark/50">
        <nav
          className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-1.5 text-sm text-muted-foreground overflow-x-auto no-scrollbar"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-primary transition-colors whitespace-nowrap">
            Home
          </Link>
          <ChevronRight size={14} />
          <Link href="/shop" className="hover:text-primary transition-colors whitespace-nowrap">
            Shop
          </Link>
          <ChevronRight size={14} />
          <Link
            href={`/shop?category=${product.category}`}
            className="hover:text-primary transition-colors whitespace-nowrap"
          >
            {categoryLabel}
          </Link>
          <ChevronRight size={14} />
          <span className="text-foreground dark:text-white font-medium truncate">
            {product.name}
          </span>
        </nav>
      </div>

      {/* ── Product Section ─────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Left — Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Main image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden glass-card mb-4">
              <div
                className="absolute inset-0 transition-all duration-700"
                style={{
                  background: `radial-gradient(circle at 45% 35%, ${mainGradient}40, transparent 60%), radial-gradient(circle at 70% 70%, ${mainGradient}20, transparent 50%), linear-gradient(135deg, #F8E7EC, #FFF0F5, #FCE4EC)`,
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.span
                  key={selectedColorIndex}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.5 }}
                  transition={{ duration: 0.4 }}
                  className="text-8xl md:text-9xl"
                >
                  {catEmoji[product.category] || '✨'}
                </motion.span>
              </div>
              {/* Badge */}
              {product.badge && (
                <div
                  className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-accent font-semibold uppercase tracking-wider ${
                    product.badge === 'bestseller'
                      ? 'bg-gradient-to-r from-primary to-primary-dark text-white'
                      : product.badge === 'new'
                      ? 'bg-gradient-to-r from-gold to-gold-light text-dark'
                      : product.badge === 'sale'
                      ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white'
                      : 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white'
                  }`}
                >
                  {product.badge === 'sale' ? `-${discount}%` : product.badge}
                </div>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedThumb(idx)}
                  className={`relative flex-1 aspect-square rounded-xl overflow-hidden transition-all ${
                    selectedThumb === idx
                      ? 'ring-2 ring-primary ring-offset-2 ring-offset-background dark:ring-offset-dark'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(circle, ${mainGradient}30, transparent 70%), linear-gradient(135deg, #F8E7EC, #FFF0F5)`,
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl opacity-40">
                      {catEmoji[product.category] || '✨'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right — Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col"
          >
            {/* Badge text */}
            {product.badge && (
              <span className="inline-flex items-center gap-1.5 text-xs font-accent uppercase tracking-widest text-primary mb-2">
                <Sparkles size={12} />
                {product.badge}
              </span>
            )}

            {/* Name */}
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground dark:text-white mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.floor(product.rating)
                        ? 'fill-gold text-gold'
                        : 'text-gray-300 dark:text-gray-600'
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {product.rating}
              </span>
              <button
                onClick={() => setActiveTab('reviews')}
                className="text-sm text-primary hover:underline"
              >
                {product.reviewCount} reviews
              </button>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-5">
              <span
                className={`font-heading text-3xl font-bold ${
                  product.originalPrice ? 'text-gold' : 'text-foreground dark:text-white'
                }`}
              >
                ${product.price}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-muted-foreground line-through">
                    ${product.originalPrice}
                  </span>
                  <span className="px-2 py-0.5 bg-red-50 dark:bg-red-500/10 text-red-500 text-xs font-accent font-semibold rounded-full">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            {/* Short description */}
            <p className="text-muted-foreground leading-relaxed mb-6">
              {product.shortDescription}. {product.description.substring(0, 150)}…
            </p>

            {/* Color selector */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-6">
                <p className="text-sm font-accent font-medium text-foreground dark:text-white mb-3">
                  Color:{' '}
                  <span className="text-muted-foreground">
                    {product.colors[selectedColorIndex].name}
                  </span>
                </p>
                <div className="flex gap-3">
                  {product.colors.map((color, i) => (
                    <button
                      key={color.hex}
                      onClick={() => setSelectedColorIndex(i)}
                      className={`w-9 h-9 rounded-full transition-all ${
                        selectedColorIndex === i
                          ? 'ring-2 ring-primary ring-offset-2 ring-offset-background dark:ring-offset-dark scale-110'
                          : 'hover:scale-110'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      aria-label={`Select ${color.name}`}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-sm font-accent font-medium text-foreground dark:text-white mb-3">
                Quantity
              </p>
              <div className="inline-flex items-center gap-0 rounded-xl border border-border dark:border-border-dark overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="px-3.5 py-2.5 hover:bg-secondary dark:hover:bg-dark-card transition-colors disabled:opacity-30"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span className="px-5 py-2.5 text-sm font-accent font-semibold text-foreground dark:text-white min-w-[3rem] text-center border-x border-border dark:border-border-dark">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock}
                  className="px-3.5 py-2.5 hover:bg-secondary dark:hover:bg-dark-card transition-colors disabled:opacity-30"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>
              <span className="ml-3 text-xs text-muted-foreground">
                {product.stock} in stock
              </span>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm relative z-10"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {addedToCart ? (
                    <>
                      <CheckCircle2 size={18} /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={18} /> Add to Cart
                    </>
                  )}
                </span>
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => toggleWishlist(product)}
                className={`btn-secondary flex items-center justify-center gap-2 text-sm ${
                  isInWishlist ? '!border-primary !text-primary' : ''
                }`}
              >
                <Heart
                  size={18}
                  className={isInWishlist ? 'fill-primary' : ''}
                />
                {isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
              </motion.button>
            </div>

            {/* Perks */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: '🚚', text: 'Free Shipping over $50' },
                { icon: '🔄', text: '30-Day Returns' },
                { icon: '🐰', text: 'Cruelty-Free' },
                { icon: '🌿', text: 'Clean Beauty' },
              ].map((perk) => (
                <div
                  key={perk.text}
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-secondary/40 dark:bg-dark-card/50 text-xs text-muted-foreground"
                >
                  <span>{perk.icon}</span>
                  {perk.text}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Tabs Section ────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        {/* Tab headers */}
        <div className="flex overflow-x-auto no-scrollbar border-b border-border dark:border-border-dark mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-5 py-3 text-sm font-accent font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground dark:hover:text-white'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {/* Description */}
            {activeTab === 'description' && (
              <div className="max-w-3xl">
                <p className="text-foreground/80 dark:text-white/80 leading-relaxed text-base">
                  {product.description}
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="glass-card rounded-xl p-4 text-center">
                    <p className="text-2xl mb-1">💎</p>
                    <p className="text-sm font-accent font-medium text-foreground dark:text-white">Premium Quality</p>
                    <p className="text-xs text-muted-foreground mt-1">Luxury formulation</p>
                  </div>
                  <div className="glass-card rounded-xl p-4 text-center">
                    <p className="text-2xl mb-1">🧪</p>
                    <p className="text-sm font-accent font-medium text-foreground dark:text-white">Dermatologist Tested</p>
                    <p className="text-xs text-muted-foreground mt-1">Safe for all skin types</p>
                  </div>
                  <div className="glass-card rounded-xl p-4 text-center">
                    <p className="text-2xl mb-1">🌱</p>
                    <p className="text-sm font-accent font-medium text-foreground dark:text-white">Clean Ingredients</p>
                    <p className="text-xs text-muted-foreground mt-1">No harsh chemicals</p>
                  </div>
                </div>
              </div>
            )}

            {/* Ingredients */}
            {activeTab === 'ingredients' && (
              <div className="max-w-3xl">
                {product.ingredients && product.ingredients.length > 0 ? (
                  <ul className="space-y-3">
                    {product.ingredients.map((ingredient) => (
                      <li
                        key={ingredient}
                        className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30 dark:bg-dark-card/50"
                      >
                        <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-500/10 flex items-center justify-center shrink-0">
                          <Leaf size={14} className="text-green-600 dark:text-green-400" />
                        </div>
                        <span className="text-foreground/80 dark:text-white/80 text-sm">
                          {ingredient}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted-foreground">
                    Ingredient information is not available for this product.
                  </p>
                )}
              </div>
            )}

            {/* How to Use */}
            {activeTab === 'howToUse' && (
              <div className="max-w-3xl">
                {product.howToUse ? (
                  <div className="space-y-4">
                    {product.howToUse.split('. ').filter(Boolean).map((step, i) => (
                      <div key={i} className="flex gap-4 p-4 rounded-xl glass-card">
                        <div className="w-8 h-8 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                          <span className="text-sm font-accent font-bold text-primary">
                            {i + 1}
                          </span>
                        </div>
                        <p className="text-foreground/80 dark:text-white/80 text-sm leading-relaxed pt-1">
                          {step.trim().replace(/\.$/, '')}.
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    Usage instructions are not available for this product.
                  </p>
                )}
              </div>
            )}

            {/* Reviews */}
            {activeTab === 'reviews' && (
              <div className="max-w-3xl">
                {productReviews.length > 0 ? (
                  <div className="space-y-4">
                    {productReviews.map((review) => (
                      <motion.div
                        key={review.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card rounded-2xl p-5"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              {/* Avatar placeholder */}
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/30 to-gold/30 flex items-center justify-center text-xs font-bold text-primary">
                                {review.author
                                  .split(' ')
                                  .map((n) => n[0])
                                  .join('')}
                              </div>
                              <div>
                                <p className="text-sm font-accent font-semibold text-foreground dark:text-white">
                                  {review.author}
                                </p>
                                {review.verified && (
                                  <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                                    <CheckCircle2 size={10} /> Verified Purchase
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(review.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                        </div>

                        {/* Stars */}
                        <div className="flex items-center gap-0.5 mb-2">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              size={13}
                              className={
                                i < review.rating
                                  ? 'fill-gold text-gold'
                                  : 'text-gray-300 dark:text-gray-600'
                              }
                            />
                          ))}
                        </div>

                        <h4 className="font-accent font-semibold text-foreground dark:text-white text-sm mb-1">
                          {review.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {review.content}
                        </p>

                        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/50 dark:border-border-dark/50">
                          <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                            <ThumbsUp size={12} /> Helpful ({review.helpful})
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Star size={40} className="mx-auto text-muted/30 mb-3" />
                    <p className="text-muted-foreground text-sm">
                      No reviews yet. Be the first to review this product!
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* FAQ */}
            {activeTab === 'faq' && (
              <div className="max-w-3xl space-y-3">
                {faqItems.map((item, i) => (
                  <div
                    key={i}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 text-left"
                      aria-expanded={openFaq === i}
                    >
                      <span className="text-sm font-accent font-medium text-foreground dark:text-white pr-4">
                        {item.q}
                      </span>
                      <motion.div
                        animate={{ rotate: openFaq === i ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="shrink-0"
                      >
                        <ChevronDown size={16} className="text-muted-foreground" />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ── Related Products ────────────────────────────── */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 pb-20">
          <div className="section-divider mb-12" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground dark:text-white">
              You May Also{' '}
              <span className="gradient-text">Love</span>
            </h2>
            <p className="text-muted-foreground text-sm mt-2">
              More from the {categoryLabel} collection
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
