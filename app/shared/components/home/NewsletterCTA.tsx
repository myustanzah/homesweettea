'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';

export default function NewsletterCTA() {
  const [email, setEmail] = useState('');
  const [done, setDone]   = useState(false);
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setDone(true); }
  };

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.55 }}
          className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-4xl p-10 md:p-14 text-center relative overflow-hidden shadow-btn"
        >
          {/* Background circles */}
          <div className="absolute top-[-40px] right-[-40px] w-48 h-48 bg-white/10 rounded-full" />
          <div className="absolute bottom-[-30px] left-[-30px] w-32 h-32 bg-white/10 rounded-full" />

          <div className="relative z-10">
            <span className="text-4xl mb-4 block">🍊</span>
            <h2 className="font-syne font-bold text-white text-3xl md:text-4xl mb-3">
              Get Exclusive Deals
            </h2>
            <p className="text-orange-100 mb-8 max-w-md mx-auto">
              Subscribe for weekly offers, new menu drops, and up to 20% off your next order.
            </p>

            {done ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-2xl inline-block"
              >
                🎉 You&apos;re in! Check your inbox for a surprise offer.
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <div className="flex-1 relative">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/60 font-medium text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-6 py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all whitespace-nowrap"
                >
                  Subscribe <ArrowRight size={16} />
                </button>
              </form>
            )}

            <p className="text-orange-200 text-xs mt-4">No spam. Unsubscribe anytime.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

