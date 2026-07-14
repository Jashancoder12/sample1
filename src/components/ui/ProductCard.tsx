'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product, ProductCategory } from '@/types';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  index?: number;
}

const CATEGORY_GRADIENTS: Record<ProductCategory, string> = {
  lipsticks: 'linear-gradient(135deg, #F8BBD0, #E91E63, #F48FB1)',
  foundation: 'linear-gradient(135deg, #F5E6D3, #D4A76A, #E8CCAA)',
  eyeshadow: 'linear-gradient(135deg, #CE93D8, #9C27B0, #D4AF37)',
  blush: 'linear-gradient(135deg, #FFCCBC, #FF8A80, #F8BBD0)',
  mascara: 'linear-gradient(135deg, #37474F, #1F1F1F, #455A64)',
  skincare: 'linear-gradient(135deg, #E0F2F1, #B2DFDB, #FFFFFF)',
  brushes: 'linear-gradient(135deg, #F8E7EC, #D4AF37, #E8CCAA)',
  perfumes: 'linear-gradient(135deg, #E1BEE7, #CE93D8, #D4AF37)',
};

const BADGE_STYLES: Record<string, { bg: string; text: string }> = {
  new: { bg: 'bg-emerald-500', text: 'text-white' },
  bestseller: { bg: 'bg-primary', text: 'text-white' },
  sale: { bg: 'bg-red-500', text: 'text-white' },
  limited: { bg: 'bg-gold', text: 'text-dark' },
};

const ProductCard = ({ product, onQuickView }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    const selectedColor = product.colors?.[selectedColorIndex];
    addItem(product, selectedColor);
    openCart();
  };

  const handleQuickView = () => {
    onQuickView?.(product);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3.5 h-3.5 ${
          i < Math.floor(rating)
            ? 'fill-gold text-gold'
            : i < rating
              ? 'fill-gold/50 text-gold'
              : 'fill-none text-muted/40'
        }`}
      />
    ));
  };

  const isOnSale = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = isOnSale
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative rounded-2xl overflow-hidden
                 bg-white dark:bg-dark-card
                 border border-border dark:border-border-dark
                 shadow-sm hover:shadow-xl hover:shadow-primary/10
                 dark:hover:shadow-primary/5
                 transition-shadow duration-300"
    >
      {/* Image Area */}
      <div className="relative h-[200px] overflow-hidden">
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
          style={{ background: CATEGORY_GRADIENTS[product.category] }}
        />

        {/* Shimmer overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-white/10
                        dark:from-black/30 dark:to-transparent" />

        {/* Product name overlay on image for visual flair */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-heading text-white/20 text-4xl font-bold uppercase tracking-widest select-none
                           dark:text-white/10">
            {product.category}
          </span>
        </div>

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 z-10">
            <span
              className={`px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider
                         ${BADGE_STYLES[product.badge].bg} ${BADGE_STYLES[product.badge].text}
                         shadow-md`}
            >
              {product.badge === 'sale' && discountPercent > 0
                ? `-${discountPercent}%`
                : product.badge}
            </span>
          </div>
        )}

        {/* Wishlist button */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.85 }}
          onClick={(e) => {
            e.stopPropagation();
            toggleItem(product);
          }}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full
                     bg-white/80 dark:bg-dark/70 backdrop-blur-sm
                     flex items-center justify-center shadow-md
                     transition-colors duration-200 cursor-pointer
                     hover:bg-white dark:hover:bg-dark"
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-200 ${
              wishlisted
                ? 'fill-primary text-primary'
                : 'fill-none text-dark/60 dark:text-white/60'
            }`}
          />
        </motion.button>

        {/* Quick View overlay on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 bg-black/20 dark:bg-black/40 flex items-center justify-center"
        >
          <motion.button
            initial={{ y: 10, opacity: 0 }}
            animate={isHovered ? { y: 0, opacity: 1 } : { y: 10, opacity: 0 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            onClick={handleQuickView}
            className="px-5 py-2.5 rounded-full bg-white/90 dark:bg-dark/90
                       backdrop-blur-sm text-dark dark:text-white
                       text-xs font-semibold tracking-wide uppercase
                       flex items-center gap-2 shadow-lg
                       hover:bg-white dark:hover:bg-dark
                       transition-colors duration-200 cursor-pointer"
            aria-label="Quick view"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </motion.button>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Product Name */}
        <h3 className="font-heading text-base font-semibold text-dark dark:text-white
                       leading-snug line-clamp-1 group-hover:text-primary
                       transition-colors duration-200">
          {product.name}
        </h3>

        {/* Short Description */}
        <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
          {product.shortDescription}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-2.5">
          <div className="flex items-center gap-0.5">
            {renderStars(product.rating)}
          </div>
          <span className="text-[11px] text-muted-foreground">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-3">
          <span className="text-lg font-bold text-gold font-accent">
            ${product.price.toFixed(2)}
          </span>
          {isOnSale && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice!.toFixed(2)}
            </span>
          )}
        </div>

        {/* Color Swatches */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 mt-3">
            {product.colors.slice(0, 6).map((color, index) => (
              <button
                key={color.hex}
                onClick={() => setSelectedColorIndex(index)}
                className={`w-5 h-5 rounded-full border-2 transition-all duration-200 cursor-pointer
                           ${
                             selectedColorIndex === index
                               ? 'border-primary scale-110 shadow-sm'
                               : 'border-transparent hover:border-muted/50'
                           }`}
                style={{ backgroundColor: color.hex }}
                aria-label={`Select ${color.name}`}
                title={color.name}
              />
            ))}
            {product.colors.length > 6 && (
              <span className="text-[10px] text-muted-foreground ml-1">
                +{product.colors.length - 6}
              </span>
            )}
          </div>
        )}

        {/* Add to Cart */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleAddToCart}
          className="w-full mt-4 py-2.5 rounded-full text-sm font-medium tracking-wide
                     text-white flex items-center justify-center gap-2
                     shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30
                     transition-shadow duration-300 cursor-pointer relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #E91E63, #C2185B)',
          }}
          aria-label={`Add ${product.name} to cart`}
        >
          <span className="relative z-10 flex items-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
