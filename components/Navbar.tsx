'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Menu, X, UtensilsCrossed } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useHasMounted } from '@/helpers/hooks/useHasMounted';

const links = [
  { href: '/',         label: 'Home'    },
  { href: '/products', label: 'Menu'    },
  { href: '/cart',     label: 'Cart'    },
];

export default function Navbar() {
  const pathname    = usePathname();
  const hasMounted  = useHasMounted();
  const totalItems  = useCartStore((s) => s.getTotalItems());
  const [open,      setOpen]      = useState(false);
  const [scrolled,  setScrolled]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
            <UtensilsCrossed size={18} className="text-white" />
          </div>
          <span className="font-syne font-bold text-xl text-gray-900">
            Home<span className="text-gradient">Sweet</span>Tea
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`relative px-4 py-2 rounded-xl font-semibold text-sm transition-colors duration-200 ${
                pathname === href
                  ? 'text-primary-500'
                  : 'text-gray-600 hover:text-primary-500'
              }`}
            >
              {label}
              {pathname === href && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary-500 rounded-full"
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <Link
            href="/cart"
            className="relative p-2.5 rounded-xl bg-white shadow-card hover:shadow-card-hover transition-all duration-200 hover:scale-105"
          >
            <ShoppingCart size={20} className="text-gray-700" />
            {hasMounted && totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 bg-primary-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
              >
                {totalItems}
              </motion.span>
            )}
          </Link>

          {/* Order CTA */}
          <Link
            href="/products"
            className="hidden sm:block btn-primary text-sm py-2.5 px-5"
          >
            Order Now
          </Link>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2.5 rounded-xl bg-white shadow-card"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-white border-t border-orange-100 shadow-lg"
          >
            <nav className="flex flex-col p-4 gap-1">
              {links.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 rounded-xl font-semibold transition-colors ${
                    pathname === href
                      ? 'bg-primary-50 text-primary-500'
                      : 'text-gray-700 hover:bg-orange-50'
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/products"
                onClick={() => setOpen(false)}
                className="btn-primary text-center mt-2"
              >
                Order Now
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}