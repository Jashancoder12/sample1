'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";

import {
  FaInstagram,
  FaTwitter,
  FaFacebook,
  FaYoutube,
} from "react-icons/fa";

// ─── FAQ Data ───────────────────────────────────────────
const faqs = [
  {
    q: 'How long does shipping take?',
    a: 'Standard shipping takes 3-5 business days within the US. Express shipping (1-2 days) is available at checkout. International orders typically arrive within 7-14 business days.',
  },
  {
    q: 'What is your return policy?',
    a: 'We offer a 30-day satisfaction guarantee on all products. You may return opened or unopened items for a full refund. Simply contact our team to initiate a return.',
  },
  {
    q: 'Are your products cruelty-free?',
    a: 'Yes! All GlowAura products are 100% cruelty-free and certified by Leaping Bunny. We never test on animals at any stage of development.',
  },
  {
    q: 'Do you offer wholesale pricing?',
    a: 'We do work with select retail partners and beauty professionals. Please email us at partners@glowaura.com with your business details for wholesale inquiries.',
  },
  {
    q: 'How can I track my order?',
    a: 'Once your order ships, you will receive a confirmation email with a tracking number. You can also log in to your account to view order status and tracking information.',
  },
];

const SUBJECTS = [
  'General Inquiry',
  'Order Support',
  'Product Question',
  'Wholesale / Partnership',
  'Press & Media',
  'Other',
];

// ─── Fade-up variant ────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12 },
  }),
};

// ─── Contact Page ───────────────────────────────────────
export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errs.email = 'Invalid email address';
    if (!formData.subject) errs.subject = 'Please select a subject';
    if (!formData.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const contactCards = [
    {
      icon: <Mail size={20} className="text-primary" />,
      title: 'Email',
      value: 'hello@glowaura.com',
      href: 'mailto:hello@glowaura.com',
    },
    {
      icon: <Phone size={20} className="text-primary" />,
      title: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
    },
    {
      icon: <MapPin size={20} className="text-primary" />,
      title: 'Address',
      value: '123 Beauty Boulevard, New York, NY',
      href: '#',
    },
    {
      icon: <Clock size={20} className="text-primary" />,
      title: 'Business Hours',
      value: 'Mon–Fri, 9AM–6PM EST',
      href: '#',
    },
  ];

  const socialLinks = [
    { icon: <FaInstagram size={20} />, label: 'Instagram', href: '#' },
    { icon: <FaTwitter size={20} />, label: 'Twitter', href: '#' },
    { icon: <FaFacebook size={20} />, label: 'Facebook', href: '#' },
    { icon: <FaYoutube size={20} />, label: 'YouTube', href: '#' },
  ];

  return (
    <div className="min-h-screen">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-16 gradient-bg">
        <div className="blob w-72 h-72 bg-primary/15 -top-20 -left-20" />
        <div className="blob w-64 h-64 bg-gold/15 bottom-0 right-20" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center justify-center gap-2 mb-5">
              <Sparkles size={18} className="text-gold" />
              <span className="text-sm font-accent uppercase tracking-widest text-muted-foreground">
                We&apos;d Love to Hear From You
              </span>
              <Sparkles size={18} className="text-gold" />
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Whether you have a question, feedback, or just want to say hello — our
              team is here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Contact Section ──────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left — Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-card rounded-2xl p-10 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.2 }}
                    className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-500/10 flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle2 size={40} className="text-green-500" />
                  </motion.div>
                  <h3 className="font-heading text-2xl font-bold text-foreground dark:text-white mb-3">
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="btn-secondary text-sm"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="glass-card rounded-2xl p-8 space-y-5"
                  noValidate
                >
                  <h2 className="font-heading text-2xl font-bold text-foreground dark:text-white mb-2">
                    Send Us a Message
                  </h2>

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-accent font-medium text-foreground dark:text-white mb-1.5">
                      Name <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-card border ${
                        errors.name
                          ? 'border-red-400 focus:ring-red-400/30'
                          : 'border-border dark:border-border-dark focus:ring-primary/30'
                      } text-sm text-foreground dark:text-white placeholder:text-muted focus:outline-none focus:ring-2 transition-all`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-accent font-medium text-foreground dark:text-white mb-1.5">
                      Email <span className="text-primary">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-card border ${
                        errors.email
                          ? 'border-red-400 focus:ring-red-400/30'
                          : 'border-border dark:border-border-dark focus:ring-primary/30'
                      } text-sm text-foreground dark:text-white placeholder:text-muted focus:outline-none focus:ring-2 transition-all`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-accent font-medium text-foreground dark:text-white mb-1.5">
                      Subject <span className="text-primary">*</span>
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-card border ${
                        errors.subject
                          ? 'border-red-400 focus:ring-red-400/30'
                          : 'border-border dark:border-border-dark focus:ring-primary/30'
                      } text-sm text-foreground dark:text-white focus:outline-none focus:ring-2 transition-all appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%239CA3AF%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_0.75rem_center] bg-no-repeat`}
                    >
                      <option value="" disabled>
                        Select a subject
                      </option>
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p className="text-xs text-red-500 mt-1">{errors.subject}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-accent font-medium text-foreground dark:text-white mb-1.5">
                      Message <span className="text-primary">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="How can we help you?"
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-card border ${
                        errors.message
                          ? 'border-red-400 focus:ring-red-400/30'
                          : 'border-border dark:border-border-dark focus:ring-primary/30'
                      } text-sm text-foreground dark:text-white placeholder:text-muted focus:outline-none focus:ring-2 transition-all resize-none`}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-500 mt-1">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit */}
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    className="btn-primary w-full flex items-center justify-center gap-2 relative z-10"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <Send size={16} /> Send Message
                    </span>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right — Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            variants={fadeUp}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactCards.map((card) => (
                <a
                  key={card.title}
                  href={card.href}
                  className="glass-card rounded-2xl p-5 group hover-glow transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    {card.icon}
                  </div>
                  <p className="text-xs font-accent uppercase tracking-wider text-muted-foreground mb-1">
                    {card.title}
                  </p>
                  <p className="text-sm font-medium text-foreground dark:text-white">
                    {card.value}
                  </p>
                </a>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden glass-card">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/50 to-gold/10" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-2 animate-bounce-soft">
                  <MapPin size={24} className="text-primary" />
                </div>
                <p className="text-sm text-muted-foreground font-accent">
                  123 Beauty Boulevard
                </p>
                <p className="text-xs text-muted">New York, NY 10001</p>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-sm font-accent font-medium text-foreground dark:text-white mb-3">
                Follow Us
              </h3>
              <div className="flex gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all"
                    aria-label={s.label}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ Section ──────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 pb-20">
        <div className="section-divider mb-12" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground dark:text-white mb-3">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-muted-foreground text-sm">
            Quick answers to common questions
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              variants={fadeUp}
              className="glass-card rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
                aria-expanded={openFaq === i}
              >
                <span className="text-sm font-accent font-medium text-foreground dark:text-white pr-4">
                  {faq.q}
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
                    <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
