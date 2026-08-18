'use client';

import { Suspense } from 'react';
import Navbar from '@/app/shared/components/layout/Navbar';
import Footer from '@/app/shared/components/layout/Footer';
import ProductsContent from '@/app/features/Products';


export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <Suspense fallback={
        <div className="page-container pt-28 pb-20">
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

