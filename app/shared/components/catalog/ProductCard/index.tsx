'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Plus, Check, Clock } from 'lucide-react';
import { Product } from '@/app/shared/types';
import { useCartStore } from '@/app/shared/lib/store/cartStore';

interface ProductCardProps {
  product: Product;
}

const categoryColors: Record<string, string> = {
  food:    'bg-orange-100 text-orange-700',
  drinks:  'bg-blue-100 text-blue-700',
  dessert: 'bg-pink-100 text-pink-700',
};

const tagColors: Record<string, string> = {
  bestseller:   'bg-red-100 text-red-600',
  spicy:        'bg-orange-100 text-orange-600',
  healthy:      'bg-green-100 text-green-700',
  vegan:        'bg-emerald-100 text-emerald-700',
  vegetarian:   'bg-lime-100 text-lime-700',
  'gluten-free':'bg-yellow-100 text-yellow-700',
};

export default function ProductCard({ product }: ProductCardProps) {
  const addItem     = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(255,107,53,0.18)' }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-3xl overflow-hidden shadow-card flex flex-col group"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden flex-shrink-0">
        <Image
          src={product.image}
          alt={product.name}
          fill
          style={{ objectFit: 'cover' }}
          className="group-hover:scale-108 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <span className={`tag-badge ${categoryColors[product.category]}`}>
            {product.category}
          </span>
          {product.tags?.[0] && (
            <span className={`tag-badge ${tagColors[product.tags[0]] ?? 'bg-gray-100 text-gray-600'}`}>
              {product.tags[0]}
            </span>
          )}
        </div>
        {product.preparationTime && (
          <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm rounded-xl px-2 py-1 flex items-center gap-1 text-xs text-gray-600 font-medium">
            <Clock size={11} /> {product.preparationTime}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-syne font-bold text-gray-900 text-base leading-tight mb-1 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-3 line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-4">
          <Star size={13} className="fill-yellow-400 text-yellow-400" />
          <span className="font-semibold text-gray-800 text-sm">{product.rating}</span>
          <span className="text-gray-400 text-xs">({product.reviews} reviews)</span>
        </div>

        {/* Price + Add */}
        <div className="flex items-center justify-between">
          <div>
            <span className="font-syne font-bold text-primary-500 text-xl">
              ${product.price.toFixed(2)}
            </span>
          </div>
          <motion.button
            onClick={handleAdd}
            whileTap={{ scale: 0.93 }}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl font-semibold text-sm transition-all duration-300 ${
              added
                ? 'bg-green-500 text-white'
                : 'bg-primary-500 hover:bg-primary-600 text-white shadow-btn hover:shadow-btn-hover'
            }`}
          >
            <AnimatePresence mode="wait">
              {added ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="flex items-center gap-1.5"
                >
                  <Check size={15} /> Added!
                </motion.span>
              ) : (
                <motion.span
                  key="plus"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="flex items-center gap-1.5"
                >
                  <Plus size={15} /> Add
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

