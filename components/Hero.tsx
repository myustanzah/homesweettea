'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, Clock, ShieldCheck, Truck } from 'lucide-react';

const floatingItems = [
  { emoji: '🍔', top: '12%',  left: '8%',  delay: 0    },
  { emoji: '🍕', top: '20%',  right: '5%', delay: 0.4  },
  { emoji: '🥤', bottom: '25%', left: '6%', delay: 0.8  },
  { emoji: '🍩', bottom: '18%', right: '8%', delay: 1.2 },
  { emoji: '🌮', top: '55%',  left: '3%',  delay: 0.6  },
];

const stats = [
  { icon: <Truck size={18} />,       value: '30 min',  label: 'Avg delivery' },
  { icon: <Star size={18} />,        value: '4.9 ★',   label: 'Rating'       },
  { icon: <ShieldCheck size={18} />, value: '10k+',    label: 'Happy orders' },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-mesh overflow-hidden flex items-center pt-20">

      {/* Decorative blobs */}
      <div className="absolute top-[-80px] right-[-80px] w-[480px] h-[480px] bg-gradient-to-br from-primary-200/50 to-secondary-200/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-60px] left-[-60px] w-[340px] h-[340px] bg-gradient-to-tr from-green-100/60 to-yellow-100/60 rounded-full blur-3xl pointer-events-none" />

      {/* Floating emojis */}
      {floatingItems.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: item.delay + 0.8, type: 'spring', stiffness: 200 }}
          style={{ position: 'absolute', top: item.top, bottom: item.bottom, left: item.left, right: item.right }}
          className={`text-3xl select-none pointer-events-none hidden lg:block ${
            i % 2 === 0 ? 'animate-float' : 'animate-float-delay'
          }`}
        >
          {item.emoji}
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-12 lg:py-20">

          {/* ── Left column ─────────────────────────────── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-6 z-10"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 bg-orange-100 text-primary-600 font-semibold text-sm px-4 py-2 rounded-full border border-orange-200">
                🚀 Free delivery on orders $25+
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-syne font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-gray-900"
            >
              Taste the{' '}
              <span className="text-gradient">Best</span>
              <br />
              Food in Town
            </motion.h1>

            {/* Sub-headline */}
            <motion.p variants={itemVariants} className="text-gray-500 text-lg max-w-md leading-relaxed">
              Fresh ingredients, handcrafted recipes, and lightning-fast delivery—
              right to your doorstep in under 30 minutes.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary flex items-center gap-2 text-base">
                Start Order <ArrowRight size={18} />
              </Link>
              <Link href="/products" className="btn-outline text-base">
                Browse Menu
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-2"
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="flex items-center gap-2.5 bg-white rounded-2xl px-4 py-2.5 shadow-card"
                >
                  <span className="text-primary-500">{s.icon}</span>
                  <div>
                    <p className="font-syne font-bold text-gray-900 text-sm leading-none">{s.value}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{s.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right column — hero image ────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: 3 }}
            animate={{ opacity: 1, scale: 1,    rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
            className="relative flex justify-center items-center z-10"
          >
            {/* Circular image with blob border */}
            <div className="relative w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] lg:w-[480px] lg:h-[480px]">
              {/* Spinning ring */}
              <div className="absolute inset-[-12px] rounded-full border-4 border-dashed border-orange-200 animate-spin-slow" />
              {/* Main image */}
              <div
                className="w-full h-full overflow-hidden shadow-[0_20px_60px_rgba(255,107,53,0.25)]"
                style={{ borderRadius: '60% 40% 55% 45% / 45% 55% 45% 55%' }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=85"
                  alt="Delicious food"
                  fill
                  style={{ objectFit: 'cover' }}
                  priority
                />
              </div>

              {/* Floating card: top rating */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 }}
                className="absolute top-4 -right-4 sm:-right-8 bg-white rounded-2xl shadow-card px-3 py-2 flex items-center gap-2"
              >
                <div className="w-8 h-8 bg-yellow-400 rounded-xl flex items-center justify-center text-lg">⭐</div>
                <div>
                  <p className="font-syne font-bold text-gray-900 text-sm">4.9 / 5.0</p>
                  <p className="text-gray-400 text-xs">10k+ reviews</p>
                </div>
              </motion.div>

              {/* Floating card: delivery */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 }}
                className="absolute bottom-8 -left-4 sm:-left-8 bg-white rounded-2xl shadow-card px-3 py-2 flex items-center gap-2"
              >
                <div className="w-8 h-8 bg-green-100 rounded-xl flex items-center justify-center text-lg">🚚</div>
                <div>
                  <p className="font-syne font-bold text-gray-900 text-sm">Fast Delivery</p>
                  <p className="text-gray-400 text-xs">Under 30 min</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" className="fill-white w-full">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}