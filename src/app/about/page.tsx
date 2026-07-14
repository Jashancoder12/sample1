'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Sparkles,
  Heart,
  Leaf,
  Recycle,
  Globe,
  ArrowRight,
  Mail,
} from "lucide-react";

import { FaInstagram, FaTwitter } from "react-icons/fa";

// ─── Animated counter hook ──────────────────────────────
function useCounter(target: number, inView: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, inView]);
  return count;
}

// ─── Fade-up variant ────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15 },
  }),
};

// ─── Component ──────────────────────────────────────────
export default function AboutPage() {
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-50px' });

  const customers = useCounter(500, statsInView);
  const productCount = useCounter(200, statsInView);
  const countries = useCounter(50, statsInView);

  const values = [
    {
      emoji: '🐰',
      title: 'Cruelty Free',
      description:
        'We never test on animals. Every product is certified cruelty-free and crafted with compassion.',
      icon: <Heart size={20} className="text-pink-500" />,
      gradient: 'from-pink-500/10 to-rose-500/10',
    },
    {
      emoji: '🌿',
      title: 'Natural Ingredients',
      description:
        'We harness the power of nature with clean, effective ingredients sourced responsibly from around the world.',
      icon: <Leaf size={20} className="text-green-500" />,
      gradient: 'from-green-500/10 to-emerald-500/10',
    },
    {
      emoji: '♻️',
      title: 'Sustainability',
      description:
        'From recyclable packaging to carbon-neutral shipping, sustainability is woven into everything we do.',
      icon: <Recycle size={20} className="text-teal-500" />,
      gradient: 'from-teal-500/10 to-cyan-500/10',
    },
    {
      emoji: '🌍',
      title: 'Inclusivity',
      description:
        'Beauty is for everyone. Our shade ranges and formulations celebrate every skin tone and type.',
      icon: <Globe size={20} className="text-indigo-500" />,
      gradient: 'from-indigo-500/10 to-violet-500/10',
    },
  ];

  const teamMembers = [
    {
      name: 'Isabelle Laurent',
      role: 'Founder & Creative Director',
      gradient: 'from-primary/30 to-gold/20',
    },
    {
      name: 'Dr. Amara Osei',
      role: 'Head of Product Development',
      gradient: 'from-gold/30 to-primary/20',
    },
    {
      name: 'Mei-Lin Chen',
      role: 'Lead Makeup Artist',
      gradient: 'from-pink-400/30 to-purple-400/20',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* ── Hero ────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-20 gradient-bg">
        <div className="blob w-96 h-96 bg-primary/20 -top-40 -left-40" />
        <div className="blob w-72 h-72 bg-gold/20 top-20 right-0" />
        <div className="blob w-56 h-56 bg-pink-300/20 bottom-0 left-1/3" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-2 mb-5">
              <Sparkles size={18} className="text-gold" />
              <span className="text-sm font-accent uppercase tracking-widest text-muted-foreground">
                Our Story
              </span>
              <Sparkles size={18} className="text-gold" />
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Beauty That{' '}
              <span className="gradient-text">Speaks</span>
              <br />
              Before You Do
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              Founded in 2019, GlowAura is more than a beauty brand — we are a movement
              that celebrates individuality, inclusivity, and the transformative power of
              self-expression.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Brand Story ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
          >
            <span className="text-sm font-accent uppercase tracking-widest text-primary mb-3 block">
              The Journey
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground dark:text-white mb-6">
              The GlowAura{' '}
              <span className="gradient-text">Journey</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                GlowAura was founded on the belief that every person deserves to feel
                beautiful in their own skin. What started as a small collection of
                artisanal lipsticks has grown into a comprehensive luxury beauty house
                loved by hundreds of thousands around the world.
              </p>
              <p>
                Our founder, Isabelle Laurent, envisioned a brand that would bridge the
                gap between high-performance cosmetics and clean, ethical beauty. Every
                product is meticulously formulated with premium natural ingredients,
                rigorously tested for efficacy, and packaged with sustainability in
                mind.
              </p>
              <p>
                Today, GlowAura stands at the intersection of science and art — where
                innovative skincare meets timeless glamour. We continue to push
                boundaries, launch groundbreaking products, and inspire a global
                community of beauty enthusiasts to embrace their glow.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            variants={fadeUp}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary to-gold/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-8xl block mb-4">✨</span>
                  <p className="font-heading text-2xl text-foreground/30 dark:text-white/30">
                    GlowAura
                  </p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute top-8 right-8 w-20 h-20 rounded-full bg-gold/20 animate-float" />
              <div className="absolute bottom-12 left-8 w-14 h-14 rounded-full bg-primary/20 animate-float-delayed" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Mission & Vision ────────────────────────────── */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground dark:text-white">
              What <span className="gradient-text">Drives</span> Us
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Mission */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              variants={fadeUp}
              className="glass-card rounded-2xl p-8 relative overflow-hidden group"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-primary/10 group-hover:scale-150 transition-transform duration-700" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-5">
                  <Sparkles size={22} className="text-primary" />
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground dark:text-white mb-3">
                  Our Mission
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  To empower every individual to express their unique beauty through
                  premium, ethically crafted cosmetics that make a positive impact on
                  both people and the planet.
                </p>
              </div>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              variants={fadeUp}
              className="glass-card rounded-2xl p-8 relative overflow-hidden group"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gold/10 group-hover:scale-150 transition-transform duration-700" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gold/10 dark:bg-gold/20 flex items-center justify-center mb-5">
                  <Globe size={22} className="text-gold" />
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground dark:text-white mb-3">
                  Our Vision
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  A world where beauty is inclusive, sustainable, and accessible to all —
                  where every shade, every formula, and every experience is designed to
                  celebrate the diversity of human beauty.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Values ──────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground dark:text-white mb-3">
            Our <span className="gradient-text">Values</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            The principles that guide every decision we make
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              variants={fadeUp}
              className="glass-card rounded-2xl p-6 text-center group hover-glow transition-all"
            >
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.gradient} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-500`}
              >
                <span className="text-3xl">{value.emoji}</span>
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground dark:text-white mb-2">
                {value.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Stats ───────────────────────────────────────── */}
      <section className="py-20 gradient-bg" ref={statsRef}>
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { value: customers, suffix: 'K+', label: 'Happy Customers' },
              { value: productCount, suffix: '+', label: 'Products' },
              { value: countries, suffix: '+', label: 'Countries' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="glass-card rounded-2xl p-8"
              >
                <p className="font-heading text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                  {stat.suffix}
                </p>
                <p className="text-muted-foreground font-accent text-sm">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground dark:text-white mb-3">
            Meet Our <span className="gradient-text">Experts</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            The brilliant minds behind GlowAura&apos;s innovation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              variants={fadeUp}
              className="glass-card rounded-2xl overflow-hidden group hover-glow"
            >
              {/* Avatar placeholder */}
              <div className="aspect-[3/4] relative">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${member.gradient}`}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-white/30 dark:bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <span className="text-4xl">👤</span>
                  </div>
                </div>
              </div>
              <div className="p-5 text-center">
                <h3 className="font-heading text-lg font-bold text-foreground dark:text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-muted-foreground font-accent">
                  {member.role}
                </p>
                <div className="flex justify-center gap-3 mt-3">
                  <a href="#" className="text-muted hover:text-primary transition-colors" aria-label="Instagram">
                    <FaInstagram size={16} />
                  </a>
                  <a href="#" className="text-muted hover:text-primary transition-colors" aria-label="Twitter">
                    <FaTwitter size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Newsletter CTA ──────────────────────────────── */}
      <section className="py-20 gradient-bg relative overflow-hidden">
        <div className="blob w-80 h-80 bg-primary/15 -top-20 left-1/4" />
        <div className="blob w-64 h-64 bg-gold/15 bottom-0 right-1/4" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Sparkles size={28} className="text-gold mx-auto mb-4" />
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground dark:text-white mb-4">
              Join the GlowAura{' '}
              <span className="gradient-text">Family</span>
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Subscribe to our newsletter for exclusive launches, beauty tips, and a
              special 15% off your first order.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <div className="relative flex-1">
                <Mail
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-3 rounded-full bg-white dark:bg-dark-card border border-border dark:border-border-dark text-sm text-foreground dark:text-white placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  required
                />
              </div>
              <button className="btn-primary px-6 whitespace-nowrap flex items-center justify-center gap-2 relative z-10">
                <span className="relative z-10 flex items-center gap-2">
                  Subscribe <ArrowRight size={16} />
                </span>
              </button>
            </form>

            <p className="text-xs text-muted mt-4">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
