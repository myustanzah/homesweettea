'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { products } from '@/app/shared/lib/data/products';
import ProductCard from '@/app/shared/components/catalog/ProductCard';

const featured = products.filter((p) => p.isFeatured);

export default function FeaturedFoods() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="page-container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-primary-500 font-semibold text-sm mb-2">
              <TrendingUp size={16} /> Popular Right Now
            </span>
            <h2 className="section-title">
              Featured <span className="text-gradient">Foods</span>
            </h2>
            <p className="text-gray-400 mt-2 max-w-md">
              Handpicked dishes loved by thousands — made fresh, delivered fast.
            </p>
          </div>
          <Link
            href="/products"
            className="flex items-center gap-2 text-primary-500 font-semibold hover:gap-3 transition-all duration-200 flex-shrink-0"
          >
            View all <ArrowRight size={18} />
          </Link>
        </motion.div>

        {/* Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

