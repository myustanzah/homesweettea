'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { reviews } from '@/data/products';

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}
        />
      ))}
    </div>
  );
}

export default function CustomerReviews() {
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
          className="text-center mb-12"
        >
          <span className="inline-block text-primary-500 font-semibold text-sm mb-2">
            💬 Real People, Real Love
          </span>
          <h2 className="section-title">
            What Customers <span className="text-gradient">Say</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-lg mx-auto">
            Don&apos;t just take our word for it — here&apos;s what our community thinks.
          </p>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-6 shadow-card relative overflow-hidden"
            >
              {/* Quote icon */}
              <div className="absolute top-4 right-4 text-orange-100">
                <Quote size={40} className="fill-orange-100" />
              </div>

              {/* Stars */}
              <Stars rating={review.rating} />

              {/* Comment */}
              <p className="text-gray-600 text-sm leading-relaxed mt-3 mb-5 line-clamp-4">
                &ldquo;{review.comment}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-orange-200">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="44px"
                  />
                </div>
                <div>
                  <p className="font-syne font-bold text-gray-900 text-sm">{review.name}</p>
                  <p className="text-gray-400 text-xs">{review.location} · {review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary stat */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-12 flex flex-wrap justify-center gap-8"
        >
          {[
            { value: '4.9/5', label: 'Average rating' },
            { value: '10,000+', label: 'Happy customers' },
            { value: '98%', label: 'Would recommend' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-syne font-bold text-3xl text-gradient">{stat.value}</p>
              <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}