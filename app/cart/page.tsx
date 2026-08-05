'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import Navbar  from '@/components/Navbar';
import Footer  from '@/components/Footer';
import { useCartStore }  from '@/store/cartStore';
import { useHasMounted } from '@/helpers/hooks/useHasMounted';

const DELIVERY_FEE = 2.99;
const FREE_DELIVERY_THRESHOLD = 25;

export default function CartPage() {
  const hasMounted    = useHasMounted();
  const items         = useCartStore((s) => s.items);
  const removeItem    = useCartStore((s) => s.removeItem);
  const updateQuantity= useCartStore((s) => s.updateQuantity);
  const getTotalPrice = useCartStore((s) => s.getTotalPrice);

  const subtotal = hasMounted ? getTotalPrice() : 0;
  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total    = subtotal + delivery;

  if (!hasMounted) {
    return (
      <main className="min-h-screen bg-cream">
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 pt-28 pb-20">
          <div className="h-8 skeleton rounded-xl w-40 mb-8" />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {[1,2].map((i) => (
                <div key={i} className="bg-white rounded-3xl p-4 flex gap-4 shadow-card">
                  <div className="w-24 h-24 skeleton rounded-2xl" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 skeleton rounded w-3/4" />
                    <div className="h-3 skeleton rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
            <div className="h-64 skeleton rounded-3xl" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h1 className="font-syne font-bold text-4xl text-gray-900">
              Your <span className="text-gradient">Cart</span>
            </h1>
            <p className="text-gray-400 mt-1">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </p>
          </div>
          <Link href="/products" className="flex items-center gap-2 text-primary-500 font-semibold text-sm hover:gap-3 transition-all">
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
        </motion.div>

        {items.length === 0 ? (
          /* Empty state */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-28"
          >
            <div className="text-7xl mb-5">🛒</div>
            <h2 className="font-syne font-bold text-2xl text-gray-700 mb-3">Your cart is empty</h2>
            <p className="text-gray-400 mb-8">Looks like you haven&apos;t added anything yet.</p>
            <Link href="/products" className="btn-primary inline-flex items-center gap-2">
              <ShoppingBag size={18} /> Browse Menu
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">

            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-3xl p-4 sm:p-5 flex gap-4 shadow-card"
                  >
                    {/* Image */}
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        style={{ objectFit: 'cover' }}
                        sizes="112px"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-syne font-bold text-gray-900 leading-tight line-clamp-2">
                          {item.name}
                        </h3>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="flex-shrink-0 w-8 h-8 rounded-xl bg-red-50 hover:bg-red-100 text-red-400 hover:text-red-600 flex items-center justify-center transition-colors"
                          aria-label="Remove"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full mt-1 inline-block
                        ${item.category === 'food'    ? 'bg-orange-100 text-orange-600' :
                          item.category === 'drinks'  ? 'bg-blue-100   text-blue-600'   :
                                                        'bg-pink-100   text-pink-600'}`}>
                        {item.category}
                      </span>

                      <div className="flex items-center justify-between mt-3">
                        {/* Quantity */}
                        <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="qty-btn bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-500 shadow-sm"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="font-syne font-bold text-gray-900 w-6 text-center text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="qty-btn bg-primary-500 text-white hover:bg-primary-600 shadow-sm"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="font-syne font-bold text-primary-500 text-lg">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                          {item.quantity > 1 && (
                            <p className="text-gray-400 text-xs">${item.price.toFixed(2)} each</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="bg-white rounded-3xl p-6 shadow-card sticky top-24">
                <h2 className="font-syne font-bold text-gray-900 text-lg mb-5">Order Summary</h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                    <span className="font-semibold text-gray-900">${subtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Delivery fee</span>
                    {delivery === 0 ? (
                      <span className="text-green-600 font-semibold">FREE</span>
                    ) : (
                      <span className="font-semibold text-gray-900">${delivery.toFixed(2)}</span>
                    )}
                  </div>

                  {delivery > 0 && (
                    <div className="bg-orange-50 rounded-2xl p-3 text-xs text-orange-700">
                      🚚 Add <span className="font-bold">${(FREE_DELIVERY_THRESHOLD - subtotal).toFixed(2)}</span> more for free delivery!
                    </div>
                  )}

                  <div className="border-t border-dashed border-gray-200 pt-3 flex justify-between">
                    <span className="font-syne font-bold text-gray-900">Total</span>
                    <span className="font-syne font-bold text-primary-500 text-xl">${total.toFixed(2)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="btn-primary w-full text-center flex items-center justify-center gap-2 mt-6"
                >
                  Proceed to Checkout <ArrowRight size={18} />
                </Link>

                <p className="text-center text-xs text-gray-400 mt-4">
                  🔒 Secure checkout · Free returns
                </p>
              </div>
            </motion.div>

          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}