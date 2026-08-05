'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { Category } from '@/types';
import type { Metadata } from 'next';

const categories: { value: Category; label: string; emoji: string }[] = [
  { value: 'all',     label: 'All Items', emoji: '🍽️' },
  { value: 'food',    label: 'Food',      emoji: '🍔' },
  { value: 'drinks',  label: 'Drinks',    emoji: '🥤' },
  { value: 'dessert', label: 'Desserts',  emoji: '🍰' },
];

function ProductsContent() {
  const searchParams     = useSearchParams();
  const initialCategory  = (searchParams.get('category') ?? 'all') as Category;

  const [query,    setQuery]    = useState('');
  const [category, setCategory] = useState<Category>(initialCategory);
  const [sortBy,   setSortBy]   = useState<'default' | 'price-asc' | 'price-desc' | 'rating'>('default');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const cat = searchParams.get('category') as Category;
    if (cat) setCategory(cat);
  }, [searchParams]);

  const filtered = products
    .filter((p) => category === 'all' || p.category === category)
    .filter((p) =>
      query === '' ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'price-asc')  return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating')     return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">

      {/* Page title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mb-8"
      >
        <h1 className="font-syne font-bold text-4xl md:text-5xl text-gray-900">
          Our <span className="text-gradient">Menu</span>
        </h1>
        <p className="text-gray-400 mt-2">
          {products.length} items crafted fresh — find your favourite.
        </p>
      </motion.div>

      {/* Search + Sort */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-3 mb-6"
      >
        {/* Search */}
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            ref={searchRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search food, drinks, desserts…"
            className="w-full pl-11 pr-10 py-3.5 bg-white rounded-2xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm text-gray-800 placeholder-gray-400 transition-all"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="relative">
          <SlidersHorizontal size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="pl-9 pr-4 py-3.5 bg-white rounded-2xl border border-gray-200 focus:border-primary-400 outline-none text-sm text-gray-700 appearance-none cursor-pointer min-w-[160px]"
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </motion.div>

      {/* Category pills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.15 }}
        className="flex flex-wrap gap-2.5 mb-8"
      >
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setCategory(cat.value)}
            className={`cat-pill ${category === cat.value ? 'cat-pill-active' : 'cat-pill-inactive'}`}
          >
            {cat.emoji} {cat.label}
            <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${
              category === cat.value ? 'bg-white/20' : 'bg-gray-100'
            }`}>
              {cat.value === 'all'
                ? products.length
                : products.filter((p) => p.category === cat.value).length}
            </span>
          </button>
        ))}
      </motion.div>

      {/* Results count */}
      <motion.p
        layout
        className="text-gray-400 text-sm mb-6"
      >
        Showing <span className="font-semibold text-gray-700">{filtered.length}</span> result
        {filtered.length !== 1 ? 's' : ''}
        {query && <> for &ldquo;<span className="text-primary-500">{query}</span>&rdquo;</>}
      </motion.p>

      {/* Grid */}
      <AnimatePresence mode="popLayout">
        {filtered.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-24"
          >
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="font-syne font-bold text-gray-700 text-xl mb-2">No results found</h3>
            <p className="text-gray-400">Try a different search term or category.</p>
            <button
              onClick={() => { setQuery(''); setCategory('all'); }}
              className="btn-primary mt-6 inline-block"
            >
              Clear filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <Suspense fallback={
        <div className="max-w-7xl mx-auto px-4 pt-28 pb-20">
          <div className="h-10 w-48 skeleton rounded-xl mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-card">
                <div className="h-48 skeleton" />
                <div className="p-4 space-y-3">
                  <div className="h-4 skeleton rounded-lg" />
                  <div className="h-3 skeleton rounded-lg w-3/4" />
                  <div className="h-8 skeleton rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        </div>
      }>
        <ProductsContent />
      </Suspense>
      <Footer />
    </main>
  );
}