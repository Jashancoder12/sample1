'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Truck,
  CreditCard,
  CheckCircle2,
  ChevronLeft,
  ArrowRight,
  Package,
  Shield,
  Sparkles,
} from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

const steps = [
  { id: 0, title: 'Address', icon: MapPin },
  { id: 1, title: 'Shipping', icon: Truck },
  { id: 2, title: 'Payment', icon: CreditCard },
  { id: 3, title: 'Confirmation', icon: CheckCircle2 },
];

const shippingMethods = [
  {
    id: 'standard',
    name: 'Standard Shipping',
    description: '5-7 business days',
    price: 5.99,
  },
  {
    id: 'express',
    name: 'Express Shipping',
    description: '2-3 business days',
    price: 12.99,
  },
  {
    id: 'nextday',
    name: 'Next Day Delivery',
    description: 'Next business day',
    price: 19.99,
  },
];

const countries = [
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'Germany',
  'France',
  'Japan',
  'South Korea',
  'India',
  'Brazil',
];

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const items = useCartStore((s) => s.items);
  const total = useCartStore((s) => s.total());
  const clearCart = useCartStore((s) => s.clearCart);

  // Form state
  const [address, setAddress] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
  });

  const [selectedShipping, setSelectedShipping] = useState('standard');
  const [payment, setPayment] = useState({
    cardNumber: '',
    expiration: '',
    cvv: '',
    nameOnCard: '',
  });

  const orderNumber = useMemo(
    () => `GA-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
    []
  );

  const shippingCost =
    shippingMethods.find((m) => m.id === selectedShipping)?.price || 5.99;
  const estimatedTotal = total + shippingCost;

  const goNext = () => {
    if (currentStep === 2) {
      clearCart();
    }
    setDirection(1);
    setCurrentStep((prev) => Math.min(prev + 1, 3));
  };

  const goBack = () => {
    setDirection(-1);
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <main className="min-h-screen bg-background dark:bg-surface-dark pt-8 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground dark:text-white">
            Checkout
          </h1>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between relative">
            {/* Background line */}
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-border dark:bg-border-dark" />
            {/* Active line */}
            <motion.div
              className="absolute top-5 left-0 h-0.5 bg-primary"
              initial={{ width: '0%' }}
              animate={{
                width: `${(currentStep / (steps.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            />

            {steps.map((step) => {
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              const StepIcon = step.icon;

              return (
                <div
                  key={step.id}
                  className="relative z-10 flex flex-col items-center"
                >
                  <motion.div
                    animate={{
                      scale: isActive ? 1.1 : 1,
                    }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-accent font-semibold transition-all duration-300 ${
                      isCompleted
                        ? 'bg-green-500 text-white'
                        : isActive
                        ? 'bg-primary text-white shadow-lg shadow-primary/30'
                        : 'bg-white dark:bg-dark-card text-muted-foreground border border-border dark:border-border-dark'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 size={18} />
                    ) : (
                      <StepIcon size={16} />
                    )}
                  </motion.div>
                  <span
                    className={`mt-2 text-xs font-accent font-medium hidden sm:block ${
                      isActive
                        ? 'text-primary'
                        : isCompleted
                        ? 'text-green-500'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Step Content */}
        <div className="relative overflow-hidden min-h-[500px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            >
              {/* Step 1: Shipping Address */}
              {currentStep === 0 && (
                <div className="glass-card rounded-2xl p-6 sm:p-8">
                  <h2 className="font-heading text-xl font-bold text-foreground dark:text-white mb-6 flex items-center gap-2">
                    <MapPin size={20} className="text-primary" />
                    Shipping Address
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      label="First Name"
                      value={address.firstName}
                      onChange={(v) =>
                        setAddress({ ...address, firstName: v })
                      }
                      placeholder="Jane"
                    />
                    <InputField
                      label="Last Name"
                      value={address.lastName}
                      onChange={(v) =>
                        setAddress({ ...address, lastName: v })
                      }
                      placeholder="Doe"
                    />
                    <InputField
                      label="Email"
                      type="email"
                      value={address.email}
                      onChange={(v) =>
                        setAddress({ ...address, email: v })
                      }
                      placeholder="jane@example.com"
                      fullWidth
                    />
                    <InputField
                      label="Phone"
                      type="tel"
                      value={address.phone}
                      onChange={(v) =>
                        setAddress({ ...address, phone: v })
                      }
                      placeholder="+1 (555) 123-4567"
                      fullWidth
                    />
                    <div className="sm:col-span-2">
                      <InputField
                        label="Address"
                        value={address.address}
                        onChange={(v) =>
                          setAddress({ ...address, address: v })
                        }
                        placeholder="123 Beauty Lane"
                        fullWidth
                      />
                    </div>
                    <InputField
                      label="City"
                      value={address.city}
                      onChange={(v) =>
                        setAddress({ ...address, city: v })
                      }
                      placeholder="Los Angeles"
                    />
                    <InputField
                      label="State"
                      value={address.state}
                      onChange={(v) =>
                        setAddress({ ...address, state: v })
                      }
                      placeholder="California"
                    />
                    <InputField
                      label="Zip Code"
                      value={address.zipCode}
                      onChange={(v) =>
                        setAddress({ ...address, zipCode: v })
                      }
                      placeholder="90001"
                    />
                    <div>
                      <label className="block text-xs font-accent text-muted-foreground mb-1.5">
                        Country
                      </label>
                      <select
                        value={address.country}
                        onChange={(e) =>
                          setAddress({ ...address, country: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-dark-card border border-border dark:border-border-dark focus:outline-none focus:border-primary transition-colors font-accent text-foreground dark:text-white"
                        aria-label="Country"
                      >
                        {countries.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end mt-8">
                    <button
                      onClick={goNext}
                      className="btn-primary inline-flex items-center gap-2"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        Continue to Shipping
                        <ArrowRight size={16} />
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Shipping Method */}
              {currentStep === 1 && (
                <div className="glass-card rounded-2xl p-6 sm:p-8">
                  <h2 className="font-heading text-xl font-bold text-foreground dark:text-white mb-6 flex items-center gap-2">
                    <Truck size={20} className="text-primary" />
                    Shipping Method
                  </h2>
                  <div className="space-y-3">
                    {shippingMethods.map((method) => (
                      <motion.label
                        key={method.id}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className={`flex items-center justify-between p-4 sm:p-5 rounded-xl cursor-pointer transition-all duration-300 border ${
                          selectedShipping === method.id
                            ? 'border-primary bg-primary/5 dark:bg-primary/10 shadow-md shadow-primary/10'
                            : 'border-border dark:border-border-dark hover:border-primary/30 bg-white/50 dark:bg-dark-card/50'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                              selectedShipping === method.id
                                ? 'border-primary'
                                : 'border-muted'
                            }`}
                          >
                            {selectedShipping === method.id && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-2.5 h-2.5 rounded-full bg-primary"
                              />
                            )}
                          </div>
                          <input
                            type="radio"
                            name="shipping"
                            value={method.id}
                            checked={selectedShipping === method.id}
                            onChange={() => setSelectedShipping(method.id)}
                            className="sr-only"
                            aria-label={method.name}
                          />
                          <div>
                            <p className="font-accent font-medium text-foreground dark:text-white text-sm">
                              {method.name}
                            </p>
                            <p className="text-xs text-muted-foreground font-accent">
                              {method.description}
                            </p>
                          </div>
                        </div>
                        <span className="font-heading font-bold text-foreground dark:text-white">
                          ${method.price.toFixed(2)}
                        </span>
                      </motion.label>
                    ))}
                  </div>

                  <div className="flex justify-between mt-8">
                    <button
                      onClick={goBack}
                      className="btn-secondary inline-flex items-center gap-2"
                    >
                      <ChevronLeft size={16} />
                      Back
                    </button>
                    <button
                      onClick={goNext}
                      className="btn-primary inline-flex items-center gap-2"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        Continue to Payment
                        <ArrowRight size={16} />
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Payment */}
              {currentStep === 2 && (
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                  <div className="lg:col-span-3 glass-card rounded-2xl p-6 sm:p-8">
                    <h2 className="font-heading text-xl font-bold text-foreground dark:text-white mb-6 flex items-center gap-2">
                      <CreditCard size={20} className="text-primary" />
                      Payment Details
                    </h2>
                    <div className="space-y-4">
                      <InputField
                        label="Card Number"
                        value={payment.cardNumber}
                        onChange={(v) =>
                          setPayment({ ...payment, cardNumber: v })
                        }
                        placeholder="1234 5678 9012 3456"
                        fullWidth
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <InputField
                          label="Expiration"
                          value={payment.expiration}
                          onChange={(v) =>
                            setPayment({ ...payment, expiration: v })
                          }
                          placeholder="MM/YY"
                        />
                        <InputField
                          label="CVV"
                          value={payment.cvv}
                          onChange={(v) =>
                            setPayment({ ...payment, cvv: v })
                          }
                          placeholder="123"
                        />
                      </div>
                      <InputField
                        label="Name on Card"
                        value={payment.nameOnCard}
                        onChange={(v) =>
                          setPayment({ ...payment, nameOnCard: v })
                        }
                        placeholder="Jane Doe"
                        fullWidth
                      />
                    </div>

                    {/* Divider */}
                    <div className="flex items-center gap-4 my-6">
                      <div className="flex-1 section-divider" />
                      <span className="text-xs font-accent text-muted-foreground">
                        or
                      </span>
                      <div className="flex-1 section-divider" />
                    </div>

                    {/* PayPal */}
                    <button className="w-full py-3 rounded-xl border border-border dark:border-border-dark bg-white dark:bg-dark-card hover:border-blue-400 transition-all flex items-center justify-center gap-2 font-accent font-medium text-sm text-foreground dark:text-white">
                      <span className="text-blue-600 font-bold">Pay</span>
                      <span className="text-blue-400 font-bold">Pal</span>
                    </button>

                    <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground font-accent">
                      <Shield size={14} />
                      Your payment information is encrypted and secure
                    </div>

                    <div className="flex justify-between mt-8">
                      <button
                        onClick={goBack}
                        className="btn-secondary inline-flex items-center gap-2"
                      >
                        <ChevronLeft size={16} />
                        Back
                      </button>
                      <button
                        onClick={goNext}
                        className="btn-primary inline-flex items-center gap-2"
                      >
                        <span className="relative z-10 flex items-center gap-2">
                          Place Order
                          <ArrowRight size={16} />
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Order Summary Sidebar */}
                  <div className="lg:col-span-2 glass-card rounded-2xl p-6 h-fit">
                    <h3 className="font-heading text-lg font-bold text-foreground dark:text-white mb-4">
                      Order Summary
                    </h3>
                    <div className="space-y-3 mb-4">
                      {items.map((item) => (
                        <div
                          key={item.product.id}
                          className="flex justify-between text-sm font-accent"
                        >
                          <span className="text-muted-foreground line-clamp-1 flex-1 mr-2">
                            {item.product.name} × {item.quantity}
                          </span>
                          <span className="text-foreground dark:text-white font-medium">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="section-divider mb-4" />
                    <div className="space-y-2 text-sm font-accent">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="text-foreground dark:text-white">
                          ${total.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Shipping</span>
                        <span className="text-foreground dark:text-white">
                          ${shippingCost.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <div className="section-divider my-4" />
                    <div className="flex justify-between items-center">
                      <span className="font-heading font-bold text-foreground dark:text-white">
                        Total
                      </span>
                      <span className="font-heading text-xl font-bold gradient-text">
                        ${estimatedTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Confirmation */}
              {currentStep === 3 && (
                <div className="glass-card rounded-2xl p-8 sm:p-12 text-center">
                  {/* Animated Checkmark */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      type: 'spring',
                      stiffness: 200,
                      damping: 15,
                      delay: 0.2,
                    }}
                    className="mx-auto mb-8 relative"
                  >
                    <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center mx-auto">
                      <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
                        <CheckCircle2
                          size={40}
                          className="text-green-500"
                          strokeWidth={2}
                        />
                      </div>
                    </div>
                    <motion.div
                      animate={{
                        y: [-5, 5, -5],
                        rotate: [0, 10, 0],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute -top-2 right-1/4"
                    >
                      <Sparkles size={18} className="text-gold" />
                    </motion.div>
                    <motion.div
                      animate={{
                        y: [5, -5, 5],
                        rotate: [0, -10, 0],
                      }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute -bottom-1 left-1/4"
                    >
                      <Sparkles size={14} className="text-primary-light" />
                    </motion.div>
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="font-heading text-3xl font-bold gradient-text mb-3"
                  >
                    Thank You!
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-muted-foreground font-body mb-2"
                  >
                    Your order has been placed successfully
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="inline-flex items-center gap-2 bg-secondary dark:bg-dark-card px-5 py-2.5 rounded-full mb-8"
                  >
                    <Package size={16} className="text-primary" />
                    <span className="text-sm font-accent font-medium text-foreground dark:text-white">
                      Order #{orderNumber}
                    </span>
                  </motion.div>

                  {/* Order Details */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="max-w-sm mx-auto mb-8 text-left"
                  >
                    <div className="space-y-3 text-sm font-accent">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Shipping to
                        </span>
                        <span className="text-foreground dark:text-white">
                          {address.firstName
                            ? `${address.firstName} ${address.lastName}`
                            : 'Customer'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Delivery
                        </span>
                        <span className="text-foreground dark:text-white">
                          {shippingMethods.find(
                            (m) => m.id === selectedShipping
                          )?.description || '5-7 days'}
                        </span>
                      </div>
                      <div className="section-divider" />
                      <div className="flex justify-between">
                        <span className="font-medium text-foreground dark:text-white">
                          Total Paid
                        </span>
                        <span className="font-heading font-bold gradient-text text-base">
                          ${estimatedTotal.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <Link
                      href="/shop"
                      className="btn-primary inline-flex items-center gap-2"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        Continue Shopping
                        <ArrowRight size={16} />
                      </span>
                    </Link>
                  </motion.div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}

/* Reusable input field component */
function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  fullWidth,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
  fullWidth?: boolean;
}) {
  return (
    <div className={fullWidth ? 'sm:col-span-2' : ''}>
      <label className="block text-xs font-accent text-muted-foreground mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-dark-card border border-border dark:border-border-dark focus:outline-none focus:border-primary transition-colors font-accent text-foreground dark:text-white placeholder:text-muted"
        aria-label={label}
      />
    </div>
  );
}
