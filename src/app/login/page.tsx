'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState<'signin' | 'create'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Sign In state
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');

  // Create Account state
  const [fullName, setFullName] = useState('');
  const [createEmail, setCreateEmail] = useState('');
  const [createPassword, setCreatePassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <main className="min-h-screen relative flex items-center justify-center overflow-hidden py-20 px-4">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/30 to-background dark:from-surface-dark dark:via-dark-card dark:to-surface-dark" />

      {/* Decorative Blobs */}
      <div className="blob w-72 h-72 bg-primary/20 -top-20 -left-20" />
      <div className="blob w-96 h-96 bg-gold/15 -bottom-32 -right-32 animation-delay-2000" />
      <div className="blob w-56 h-56 bg-primary-light/20 top-1/3 right-10" />

      {/* Floating Sparkles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            x: [0, i % 2 === 0 ? 15 : -15, 0],
            rotate: [0, 180, 360],
            opacity: [0.2, 0.7, 0.2],
          }}
          transition={{
            duration: 4 + i * 0.8,
            repeat: Infinity,
            delay: i * 0.5,
          }}
          className="absolute pointer-events-none"
          style={{
            top: `${15 + i * 14}%`,
            left: `${10 + i * 15}%`,
          }}
        >
          <Sparkles
            size={12 + i * 2}
            className={i % 2 === 0 ? 'text-primary/30' : 'text-gold/30'}
          />
        </motion.div>
      ))}

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="glass-card rounded-3xl p-8 sm:p-10">
          {/* Logo / Brand */}
          <div className="text-center mb-8">
            <Link href="/">
              <h2 className="font-heading text-2xl font-bold gradient-text">
                GlowAura
              </h2>
            </Link>
            <p className="text-sm text-muted-foreground font-accent mt-1">
              Welcome to luxury beauty
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex gap-1 p-1 rounded-full bg-secondary/50 dark:bg-dark-card mb-8">
            {(['signin', 'create'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative flex-1 py-2.5 text-sm font-accent font-medium rounded-full transition-colors duration-300 ${
                  activeTab === tab
                    ? 'text-white'
                    : 'text-muted-foreground hover:text-foreground dark:hover:text-white'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">
                  {tab === 'signin' ? 'Sign In' : 'Create Account'}
                </span>
              </button>
            ))}
          </div>

          {/* Form Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'signin' ? (
              <motion.form
                key="signin"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                onSubmit={(e) => e.preventDefault()}
                className="space-y-4"
              >
                {/* Email */}
                <div className="relative">
                  <label className="block text-xs font-accent text-muted-foreground mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      type="email"
                      value={signInEmail}
                      onChange={(e) => setSignInEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full pl-11 pr-4 py-3 rounded-xl text-sm bg-white dark:bg-dark-card border border-border dark:border-border-dark focus:outline-none focus:border-primary transition-colors font-accent text-foreground dark:text-white placeholder:text-muted"
                      aria-label="Email address"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="relative">
                  <label className="block text-xs font-accent text-muted-foreground mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={signInPassword}
                      onChange={(e) => setSignInPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-12 py-3 rounded-xl text-sm bg-white dark:bg-dark-card border border-border dark:border-border-dark focus:outline-none focus:border-primary transition-colors font-accent text-foreground dark:text-white placeholder:text-muted"
                      aria-label="Password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground dark:hover:text-white transition-colors"
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember Me + Forgot */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-border text-primary focus:ring-primary accent-primary"
                    />
                    <span className="text-xs font-accent text-muted-foreground">
                      Remember me
                    </span>
                  </label>
                  <button
                    type="button"
                    className="text-xs font-accent text-primary hover:text-primary-dark transition-colors"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Sign In Button */}
                <button
                  type="submit"
                  className="btn-primary w-full flex items-center justify-center gap-2 mt-6"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Sign In
                    <ArrowRight size={16} />
                  </span>
                </button>

                {/* Divider */}
                <div className="flex items-center gap-4 my-2">
                  <div className="flex-1 section-divider" />
                  <span className="text-xs font-accent text-muted-foreground">
                    or continue with
                  </span>
                  <div className="flex-1 section-divider" />
                </div>

                {/* Google Login */}
                <button
                  type="button"
                  className="w-full py-3 rounded-xl border border-border dark:border-border-dark bg-white dark:bg-dark-card hover:border-primary/30 transition-all flex items-center justify-center gap-3 font-accent font-medium text-sm text-foreground dark:text-white"
                >
                  <span className="text-lg">G</span>
                  Continue with Google
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="create"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                onSubmit={(e) => e.preventDefault()}
                className="space-y-4"
              >
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-accent text-muted-foreground mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full pl-11 pr-4 py-3 rounded-xl text-sm bg-white dark:bg-dark-card border border-border dark:border-border-dark focus:outline-none focus:border-primary transition-colors font-accent text-foreground dark:text-white placeholder:text-muted"
                      aria-label="Full name"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-accent text-muted-foreground mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      type="email"
                      value={createEmail}
                      onChange={(e) => setCreateEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full pl-11 pr-4 py-3 rounded-xl text-sm bg-white dark:bg-dark-card border border-border dark:border-border-dark focus:outline-none focus:border-primary transition-colors font-accent text-foreground dark:text-white placeholder:text-muted"
                      aria-label="Email address"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-accent text-muted-foreground mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={createPassword}
                      onChange={(e) => setCreatePassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-12 py-3 rounded-xl text-sm bg-white dark:bg-dark-card border border-border dark:border-border-dark focus:outline-none focus:border-primary transition-colors font-accent text-foreground dark:text-white placeholder:text-muted"
                      aria-label="Password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground dark:hover:text-white transition-colors"
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-xs font-accent text-muted-foreground mb-1.5">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-12 py-3 rounded-xl text-sm bg-white dark:bg-dark-card border border-border dark:border-border-dark focus:outline-none focus:border-primary transition-colors font-accent text-foreground dark:text-white placeholder:text-muted"
                      aria-label="Confirm password"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground dark:hover:text-white transition-colors"
                      aria-label={
                        showConfirmPassword
                          ? 'Hide password'
                          : 'Show password'
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Terms Checkbox */}
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 rounded border-border text-primary focus:ring-primary mt-0.5 accent-primary"
                  />
                  <span className="text-xs font-accent text-muted-foreground">
                    I agree to the{' '}
                    <button
                      type="button"
                      className="text-primary hover:text-primary-dark transition-colors underline"
                    >
                      Terms of Service
                    </button>{' '}
                    and{' '}
                    <button
                      type="button"
                      className="text-primary hover:text-primary-dark transition-colors underline"
                    >
                      Privacy Policy
                    </button>
                  </span>
                </label>

                {/* Create Account Button */}
                <button
                  type="submit"
                  className="btn-primary w-full flex items-center justify-center gap-2 mt-4"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Create Account
                    <ArrowRight size={16} />
                  </span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </main>
  );
}
