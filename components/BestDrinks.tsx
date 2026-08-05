'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Droplets, Star } from 'lucide-react';
import { products } from '@/data/products';

const bestDrinks = products.filter((p) => p.isBestDrink);

const drinkColors = [
  'from-yellow-100 to-orange-100',
  'from-amber-100 to-yellow-100',
  'from-green-100 to-emerald-100',
  'from-purple-100 to-pink-100',
  'from-blue-100 to-cyan-100',
];

export default function BestDrinks() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-blue-500 font-semibold text-sm mb-2">
              <Droplets size={16} /> Refreshingly Good
            </span>
            <h2 className="section-title">
              Best <span className="text-gradient">Drinks</span>
            </h2>
            <p className="text-gray-400 mt-2 max-w-md">
              From cold brew to tropical smoothies — your perfect sip is waiting.
            </p>
          </div>
          <Link
            href="/products?category=drinks"
            className="flex items-center gap-2 text-primary-500 font-semibold hover:gap-3 transition-all duration-200 flex-shrink-0"
          >
            See all drinks <ArrowRight size={18} />
          </Link>
        </motion.div>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="overflow-x-auto -mx-4 px-4 sm:overflow-visible sm:mx-0 sm:px-0">
          <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-5 min-w-max sm:min-w-0">
            {bestDrinks.map((drink, i) => (
              <motion.div
                key={drink.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                whileHover={{ y: -8 }}
                className={`w-44 sm:w-auto flex-shrink-0 bg-gradient-to-br ${drinkColors[i % drinkColors.length]} rounded-3xl overflow-hidden shadow-card group cursor-pointer`}
              >
                {/* Image */}
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={drink.image}
                    alt={drink.name}
                    fill
                    style={{ objectFit: 'cover' }}
                    className="group-hover:scale-110 transition-transform duration-500"
                    sizes="200px"
                  />
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-syne font-bold text-gray-900 text-sm leading-tight mb-1 line-clamp-2">
                    {drink.name}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-primary-500 text-base font-syne">
                      ${drink.price.toFixed(2)}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Star size={11} className="fill-yellow-400 text-yellow-400" />
                      {drink.rating}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}