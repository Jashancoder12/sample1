'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, MessageCircle } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'assistant' | 'user';
}

const QUICK_ACTIONS = [
  'Find my shade',
  'Skincare routine',
  'Gift ideas',
  "What's trending",
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    text: "Hi! 👋 I'm your AI beauty assistant. How can I help you find the perfect product today?",
    sender: 'assistant',
  },
];

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const handleSend = () => {
    const text = inputValue.trim();
    if (!text) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    // Simulate assistant response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Thanks for your question! I'd love to help. Our beauty experts are curating the perfect recommendation for you. ✨",
        sender: 'assistant',
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 1000);
  };

  const handleQuickAction = (action: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text: action,
      sender: 'user',
    };

    setMessages((prev) => [...prev, userMessage]);

    setTimeout(() => {
      const responses: Record<string, string> = {
        'Find my shade':
          'I can help you find your perfect shade! 🎨 What type of product are you looking for — foundation, lipstick, or concealer?',
        'Skincare routine':
          "Let's build your ideal skincare routine! 🧴 What's your skin type — oily, dry, combination, or sensitive?",
        'Gift ideas':
          "I love helping with gifts! 🎁 What's the occasion, and what's your budget range?",
        "What's trending":
          "Here's what's hot right now! 🔥 Our Velvet Rose Lipstick Collection and the Luminous Glow Serum are flying off the shelves!",
      };

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responses[action] || "I'd be happy to help with that! Tell me more about what you're looking for. ✨",
        sender: 'assistant',
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 z-[60] w-[360px] max-w-[calc(100vw-2rem)]
                       rounded-2xl overflow-hidden shadow-2xl shadow-primary/10
                       dark:shadow-black/40"
          >
            {/* Glass background */}
            <div className="absolute inset-0 bg-white/80 dark:bg-dark/90 backdrop-blur-xl" />

            {/* Content */}
            <div className="relative flex flex-col h-[480px] max-h-[70vh]">
              {/* Header */}
              <div
                className="flex items-center justify-between px-5 py-4 border-b border-border dark:border-border-dark"
                style={{
                  background: 'linear-gradient(135deg, rgba(233, 30, 99, 0.08), rgba(212, 175, 55, 0.06))',
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #E91E63, #D4AF37)' }}
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-dark dark:text-white leading-tight">
                      GlowAura AI
                    </h3>
                    <p className="text-[11px] text-muted-foreground leading-tight">
                      Beauty Assistant
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center
                             hover:bg-primary/10 dark:hover:bg-white/10
                             transition-colors duration-200 cursor-pointer"
                  aria-label="Close chat"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 no-scrollbar">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                        message.sender === 'user'
                          ? 'bg-primary text-white rounded-br-md'
                          : 'bg-secondary/60 dark:bg-dark-lighter text-dark dark:text-white/90 rounded-bl-md'
                      }`}
                    >
                      {message.text}
                    </div>
                  </motion.div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Actions */}
              {messages.length <= 1 && (
                <div className="px-4 pb-2">
                  <div className="flex flex-wrap gap-2">
                    {QUICK_ACTIONS.map((action) => (
                      <button
                        key={action}
                        onClick={() => handleQuickAction(action)}
                        className="px-3 py-1.5 rounded-full text-xs font-medium
                                   border border-primary/20 dark:border-primary/30
                                   text-primary dark:text-primary-light
                                   hover:bg-primary/10 dark:hover:bg-primary/20
                                   transition-colors duration-200 cursor-pointer"
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="px-4 py-3 border-t border-border dark:border-border-dark">
                <div className="flex items-center gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about beauty..."
                    className="flex-1 px-4 py-2.5 rounded-full text-sm
                               bg-secondary/40 dark:bg-dark-lighter
                               text-dark dark:text-white
                               placeholder:text-muted-foreground
                               border border-transparent focus:border-primary/30
                               outline-none transition-colors duration-200"
                    aria-label="Type a message"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!inputValue.trim()}
                    className="w-10 h-10 rounded-full flex items-center justify-center
                               text-white transition-all duration-200
                               disabled:opacity-40 disabled:cursor-not-allowed
                               hover:shadow-lg hover:shadow-primary/25 cursor-pointer"
                    style={{
                      background: 'linear-gradient(135deg, #E91E63, #C2185B)',
                    }}
                    aria-label="Send message"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 right-6 z-[60] w-14 h-14 rounded-full
                   flex items-center justify-center shadow-lg shadow-primary/30
                   hover:shadow-xl hover:shadow-primary/40
                   transition-shadow duration-300 cursor-pointer group"
        style={{
          background: 'linear-gradient(135deg, #E91E63, #D4AF37)',
        }}
        aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle className="w-6 h-6 text-white" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Sparkles className="w-6 h-6 text-white" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse ring */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-full animate-ping opacity-20"
            style={{ background: 'linear-gradient(135deg, #E91E63, #D4AF37)' }}
          />
        )}
      </motion.button>
    </>
  );
};

export default AIAssistant;
