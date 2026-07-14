'use client';

import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  X,
  Star,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Sparkles,
} from 'lucide-react';
import { products } from '@/data/products';
import ProductCard from '@/components/ui/ProductCard';
import { ProductCategory, FilterState } from '@/types';

// ─── Constants ──────────────────────────────────────────
const ITEMS_PER_PAGE = 9;

const ALL_CATEGORIES: { label: string; value: ProductCategory }[] = [
  { label: 'Lipsticks', value: 'lipsticks' },
  { label: 'Foundation', value: 'foundation' },
  { label: 'Eyeshadow', value: 'eyeshadow' },
  { label: 'Blush', value: 'blush' },
  { label: 'Mascara', value: 'mascara' },
  { label: 'Skincare', value: 'skincare' },
  { label: 'Brushes', value: 'brushes' },
  { label: 'Perfumes', value: 'perfumes' },
];

const PRICE_RANGES = [
  { label: '$0 – $25', min: 0, max: 25 },
  { label: '$25 – $50', min: 25, max: 50 },
  { label: '$50 – $100', min: 50, max: 100 },
  { label: '$100+', min: 100, max: Infinity },
];

const COLOR_SWATCHES = [
  { name: 'Pink', hex: '#E91E63' },
  { name: 'Red', hex: '#C2185B' },
  { name: 'Nude', hex: '#E8B4B8' },
  { name: 'Coral', hex: '#FF6F61' },
  { name: 'Berry', hex: '#880E4F' },
  { name: 'Gold', hex: '#D4AF37' },
  { name: 'Peach', hex: '#FFAB91' },
  { name: 'Brown', hex: '#6B3A2A' },
];

const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' as const },
  { label: 'Price: Low → High', value: 'price-low' as const },
  { label: 'Price: High → Low', value: 'price-high' as const },
  { label: 'Newest', value: 'newest' as const },
  { label: 'Top Rated', value: 'rating' as const },
];

// ─── Helper: initial filter state ───────────────────────
const initialFilters: FilterState = {
  categories: [],
  priceRange: [0, Infinity],
  ratings: [],
  colors: [],
  sortBy: 'featured',
  search: '',
};

// ─── Sidebar content (shared between desktop & mobile) ──
function FilterSidebar({
  filters,
  setFilters,
  resultCount,
  onClose,
}: {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resultCount: number;
  onClose?: () => void;
}) {
  const toggleCategory = (cat: ProductCategory) =>
    setFilters((f) => ({
      ...f,
      categories: f.categories.includes(cat)
        ? f.categories.filter((c) => c !== cat)
        : [...f.categories, cat],
    }));

  const setPriceRange = (min: number, max: number) =>
    setFilters((f) => {
      const isSame = f.priceRange[0] === min && f.priceRange[1] === max;
      return { ...f, priceRange: isSame ? [0, Infinity] : [min, max] };
    });

  const toggleRating = (minRating: number) =>
    setFilters((f) => ({
      ...f,
      ratings: f.ratings.includes(minRating)
        ? f.ratings.filter((r) => r !== minRating)
        : [minRating],
    }));

  const toggleColor = (hex: string) =>
    setFilters((f) => ({
      ...f,
      colors: f.colors.includes(hex)
        ? f.colors.filter((c) => c !== hex)
        : [...f.colors, hex],
    }));

  const clearAll = () => setFilters(initialFilters);

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.priceRange[0] !== 0 ||
    filters.priceRange[1] !== Infinity ||
    filters.ratings.length > 0 ||
    filters.colors.length > 0 ||
    filters.search !== '';

  return (
    <div className="space-y-6">
      {/* Header (mobile) */}
      {onClose && (
        <div className="flex items-center justify-between pb-2 border-b border-border dark:border-border-dark">
          <h2 className="font-heading text-xl font-semibold">Filters</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-secondary dark:hover:bg-dark-card transition-colors"
            aria-label="Close filters"
          >
            <X size={20} />
          </button>
        </div>
      )}

      {/* Search */}
      <div>
        <label className="block text-sm font-accent font-medium mb-2 text-foreground dark:text-white">
          Search
        </label>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
            placeholder="Search products…"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white dark:bg-dark-card border border-border dark:border-border-dark text-sm text-foreground dark:text-white placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
          />
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-sm font-accent font-medium mb-3 text-foreground dark:text-white">
          Categories
        </h3>
        <div className="space-y-2">
          {ALL_CATEGORIES.map((cat) => (
            <label
              key={cat.value}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div
                className={`w-4.5 h-4.5 rounded border-2 flex items-center justify-center transition-all ${
                  filters.categories.includes(cat.value)
                    ? 'bg-primary border-primary'
                    : 'border-muted group-hover:border-primary/50 dark:border-gray-600'
                }`}
              >
                {filters.categories.includes(cat.value) && (
                  <motion.svg
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-3 h-3 text-white"
                    viewBox="0 0 12 12"
                  >
                    <path
                      d="M2 6l3 3 5-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                )}
              </div>
              <span className="text-sm text-foreground/80 dark:text-white/80 group-hover:text-primary transition-colors">
                {cat.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-sm font-accent font-medium mb-3 text-foreground dark:text-white">
          Price Range
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {PRICE_RANGES.map((pr) => {
            const active =
              filters.priceRange[0] === pr.min && filters.priceRange[1] === pr.max;
            return (
              <button
                key={pr.label}
                onClick={() => setPriceRange(pr.min, pr.max)}
                className={`py-2 px-3 rounded-lg text-xs font-accent font-medium transition-all border ${
                  active
                    ? 'bg-primary text-white border-primary shadow-md shadow-primary/20'
                    : 'bg-white dark:bg-dark-card border-border dark:border-border-dark text-foreground/70 dark:text-white/70 hover:border-primary/40'
                }`}
              >
                {pr.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Rating */}
      <div>
        <h3 className="text-sm font-accent font-medium mb-3 text-foreground dark:text-white">
          Rating
        </h3>
        <div className="space-y-2">
          {[4, 3, 2].map((minRating) => {
            const active = filters.ratings.includes(minRating);
            return (
              <button
                key={minRating}
                onClick={() => toggleRating(minRating)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all w-full ${
                  active
                    ? 'bg-primary/10 dark:bg-primary/20'
                    : 'hover:bg-secondary/50 dark:hover:bg-dark-card'
                }`}
              >
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={
                        i < minRating
                          ? 'fill-gold text-gold'
                          : 'text-gray-300 dark:text-gray-600'
                      }
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">& up</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Colors */}
      <div>
        <h3 className="text-sm font-accent font-medium mb-3 text-foreground dark:text-white">
          Colors
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {COLOR_SWATCHES.map((c) => {
            const active = filters.colors.includes(c.hex);
            return (
              <button
                key={c.hex}
                onClick={() => toggleColor(c.hex)}
                className={`w-7 h-7 rounded-full transition-all ${
                  active
                    ? 'ring-2 ring-primary ring-offset-2 ring-offset-background dark:ring-offset-dark scale-110'
                    : 'hover:scale-110'
                }`}
                style={{ backgroundColor: c.hex }}
                aria-label={`Filter by ${c.name}`}
                title={c.name}
              />
            );
          })}
        </div>
      </div>

      {/* Clear All */}
      {hasActiveFilters && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={clearAll}
          className="w-full py-2.5 rounded-xl border border-primary/30 text-primary text-sm font-accent font-medium hover:bg-primary/5 transition-all"
        >
          Clear All Filters
        </motion.button>
      )}

      {/* Result count (mobile) */}
      {onClose && (
        <button
          onClick={onClose}
          className="btn-primary w-full text-sm relative z-10"
        >
          <span className="relative z-10">Show {resultCount} Results</span>
        </button>
      )}
    </div>
  );
}

// ─── Main Shop Page ─────────────────────────────────────
export default function ShopPage() {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // ─── Filter + sort logic ────────────────────────────
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Categories
    if (filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category));
    }

    // Price range
    if (filters.priceRange[0] !== 0 || filters.priceRange[1] !== Infinity) {
      result = result.filter(
        (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
      );
    }

    // Rating
    if (filters.ratings.length > 0) {
      const minRating = Math.min(...filters.ratings);
      result = result.filter((p) => p.rating >= minRating);
    }

    // Color
    if (filters.colors.length > 0) {
      result = result.filter((p) =>
        p.colors?.some((c) => filters.colors.includes(c.hex))
      );
    }

    // Sort
    switch (filters.sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return result;
  }, [filters]);

  // Reset page on filter change
  const setFiltersAndReset: typeof setFilters = useCallback(
    (action) => {
      setFilters(action);
      setCurrentPage(1);
    },
    []
  );

  // ─── Pagination ─────────────────────────────────────
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <>
      {/* ── Hero Banner ────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-14 gradient-bg">
        {/* Blobs */}
        <div className="blob w-72 h-72 bg-primary/20 -top-20 -left-20" />
        <div className="blob w-64 h-64 bg-gold/20 -bottom-10 right-10 animation-delay-4000" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles size={20} className="text-gold" />
              <span className="text-sm font-accent uppercase tracking-widest text-muted-foreground">
                Explore Our Collection
              </span>
              <Sparkles size={20} className="text-gold" />
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              <span className="gradient-text">Shop</span>{' '}
              <span className="text-foreground dark:text-white">All Products</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Discover luxury cosmetics crafted to celebrate your unique beauty
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Main Content ───────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-28 glass-card rounded-2xl p-5">
              <FilterSidebar
                filters={filters}
                setFilters={setFiltersAndReset}
                resultCount={filteredProducts.length}
              />
            </div>
          </aside>

          {/* Products area */}
          <div className="flex-1 min-w-0">
            {/* Top bar */}
            <div className="flex items-center justify-between gap-4 mb-6">
              {/* Mobile filter toggle */}
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl glass-card text-sm font-accent font-medium hover:border-primary/40 transition-all"
                aria-label="Open filters"
              >
                <SlidersHorizontal size={16} />
                Filters
              </button>

              {/* Result count */}
              <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                <LayoutGrid size={16} />
                <span>
                  <strong className="text-foreground dark:text-white">
                    {filteredProducts.length}
                  </strong>{' '}
                  {filteredProducts.length === 1 ? 'product' : 'products'} found
                </span>
              </div>

              {/* Sort */}
              <div className="flex items-center gap-2">
                <label className="hidden sm:block text-sm text-muted-foreground whitespace-nowrap">
                  Sort by
                </label>
                <select
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFiltersAndReset((f) => ({
                      ...f,
                      sortBy: e.target.value as FilterState['sortBy'],
                    }))
                  }
                  className="py-2 px-3 pr-8 rounded-xl bg-white dark:bg-dark-card border border-border dark:border-border-dark text-sm font-accent text-foreground dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%239CA3AF%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_0.5rem_center] bg-no-repeat"
                  aria-label="Sort products"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Product grid */}
            <AnimatePresence mode="wait">
              {paginatedProducts.length > 0 ? (
                <motion.div
                  key={`page-${currentPage}-${filters.sortBy}-${filters.search}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {paginatedProducts.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-24 text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-secondary dark:bg-dark-card flex items-center justify-center mb-5">
                    <Search size={32} className="text-muted" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-foreground dark:text-white mb-2">
                    No products found
                  </h3>
                  <p className="text-muted-foreground text-sm mb-5 max-w-sm">
                    Try adjusting your filters or search query to discover more products.
                  </p>
                  <button
                    onClick={() => setFiltersAndReset(initialFilters)}
                    className="btn-primary text-sm relative z-10"
                  >
                    <span className="relative z-10">Clear All Filters</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Pagination */}
            {totalPages > 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-center justify-center gap-2 mt-10"
              >
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg glass-card disabled:opacity-30 hover:bg-primary/5 transition-all"
                  aria-label="Previous page"
                >
                  <ChevronLeft size={18} />
                </button>

                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-9 h-9 rounded-lg text-sm font-accent font-medium transition-all ${
                      currentPage === i + 1
                        ? 'bg-primary text-white shadow-md shadow-primary/25'
                        : 'glass-card hover:bg-primary/5 text-foreground dark:text-white'
                    }`}
                    aria-label={`Page ${i + 1}`}
                    aria-current={currentPage === i + 1 ? 'page' : undefined}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg glass-card disabled:opacity-30 hover:bg-primary/5 transition-all"
                  aria-label="Next page"
                >
                  <ChevronRight size={18} />
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ── Mobile Filter Drawer ───────────────────────── */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 left-0 w-80 max-w-[85vw] bg-background dark:bg-dark z-50 shadow-2xl overflow-y-auto p-5"
            >
              <FilterSidebar
                filters={filters}
                setFilters={setFiltersAndReset}
                resultCount={filteredProducts.length}
                onClose={() => setMobileFiltersOpen(false)}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
