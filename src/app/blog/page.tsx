'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Clock,
  User,
  Calendar,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { blogPosts } from '@/data/blog';
import type { BlogPost } from '@/types';

// ─── Category config ────────────────────────────────────
const CATEGORIES = [
  { label: 'All', value: 'all' },
  { label: 'Beauty Tips', value: 'beauty-tips' },
  { label: 'Skincare', value: 'skincare' },
  { label: 'Tutorials', value: 'tutorials' },
  { label: 'Trends', value: 'trends' },
] as const;

// Category-based gradient colors
const categoryGradients: Record<string, string> = {
  'beauty-tips':
    'from-pink-400/40 via-rose-300/30 to-primary/20',
  skincare:
    'from-green-300/40 via-teal-200/30 to-emerald-300/20',
  tutorials:
    'from-purple-400/40 via-violet-300/30 to-indigo-300/20',
  trends:
    'from-gold/40 via-amber-300/30 to-orange-300/20',
};

const categoryBadgeColors: Record<string, string> = {
  'beauty-tips': 'bg-pink-100 text-pink-700 dark:bg-pink-500/10 dark:text-pink-400',
  skincare: 'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400',
  tutorials: 'bg-purple-100 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400',
  trends: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
};

const categoryLabels: Record<string, string> = {
  'beauty-tips': 'Beauty Tips',
  skincare: 'Skincare',
  tutorials: 'Tutorials',
  trends: 'Trends',
};

// ─── Blog Card ──────────────────────────────────────────
function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/blog/${post.slug}`}>
        <article className="glass-card rounded-2xl overflow-hidden hover-glow transition-all duration-500">
          {/* Cover gradient */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${
                categoryGradients[post.category] ||
                'from-primary/30 to-secondary/30'
              } transition-transform duration-700 group-hover:scale-110`}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <BookOpen
                size={48}
                className="text-foreground/10 dark:text-white/10 group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Category badge */}
            <div className="absolute top-3 left-3">
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-accent font-semibold ${
                  categoryBadgeColors[post.category] || 'bg-gray-100 text-gray-700'
                }`}
              >
                {categoryLabels[post.category] || post.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <h3 className="font-heading text-lg font-bold text-foreground dark:text-white mb-2 line-clamp-2 group-hover:text-primary transition-colors">
              {post.title}
            </h3>

            <p className="text-sm text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
              {post.excerpt}
            </p>

            {/* Meta */}
            <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <User size={12} /> {post.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={12} />{' '}
                {new Date(post.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={12} /> {post.readTime}
              </span>
            </div>

            {/* Read More */}
            <span className="inline-flex items-center gap-1.5 text-sm font-accent font-medium text-primary group-hover:gap-2.5 transition-all">
              Read More <ArrowRight size={14} />
            </span>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}

// ─── Main Page ──────────────────────────────────────────
export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'all') return blogPosts;
    return blogPosts.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-16 gradient-bg">
        <div className="blob w-72 h-72 bg-primary/15 -top-20 right-10" />
        <div className="blob w-56 h-56 bg-gold/15 bottom-0 left-20" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center justify-center gap-2 mb-5">
              <Sparkles size={18} className="text-gold" />
              <span className="text-sm font-accent uppercase tracking-widest text-muted-foreground">
                Insights & Inspiration
              </span>
              <Sparkles size={18} className="text-gold" />
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Beauty <span className="gradient-text">Journal</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Expert tips, trending looks, and insider secrets from the world of
              luxury beauty
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Category Tabs ────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pt-10 pb-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-5 py-2 rounded-full text-sm font-accent font-medium transition-all ${
                activeCategory === cat.value
                  ? 'bg-primary text-white shadow-md shadow-primary/25'
                  : 'glass-card text-foreground/70 dark:text-white/70 hover:text-primary hover:border-primary/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>
      </section>

      {/* ── Blog Grid ────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-10 pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map((post, i) => (
                  <BlogCard key={post.id} post={post} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <BookOpen size={48} className="mx-auto text-muted/30 mb-4" />
                <h3 className="font-heading text-xl font-semibold text-foreground dark:text-white mb-2">
                  No posts found
                </h3>
                <p className="text-muted-foreground text-sm">
                  Check back soon for more content in this category.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
