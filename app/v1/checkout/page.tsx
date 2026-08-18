'use client';

import { useState } from 'react';
import { useRouter }  from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  User, MapPin, Phone, CreditCard, Wallet, Banknote,
  ChevronRight, ShieldCheck, ArrowLeft,
} from 'lucide-react';
import Navbar  from '@/app/shared/components/layout/Navbar';
import Footer  from '@/app/shared/components/layout/Footer';
import { useCartStore }  from '@/app/shared/lib/store/cartStore';
import { useHasMounted } from '@/app/shared/hooks/useHasMounted';
import { CheckoutForm }  from '@/app/shared/types';
import Link from 'next/link';

const paymentMethods = [
  { value: 'credit',  label: 'Credit Card',  icon: <CreditCard size={20} />,   desc: 'Visa, Mastercard, Amex' },
  { value: 'debit',   label: 'Debit Card',   icon: <CreditCard size={20} />,   desc: 'ATM debit card'         },
  { value: 'ewallet', label: 'E-Wallet',     icon: <Wallet size={20} />,        desc: 'GoPay, OVO, Dana'       },
  { value: 'cash',    label: 'Cash on Delivery', icon: <Banknote size={20} />, desc: 'Pay when delivered'     },
];

const DELIVERY_FEE = 2.99;
const FREE_DELIVERY_THRESHOLD = 25;

export default function CheckoutPage() {
  const router      = useRouter();
  const hasMounted  = useHasMounted();
  const items       = useCartStore((s) => s.items);
  const getTotalPrice = useCartStore((s) => s.getTotalPrice);
  const clearCart   = useCartStore((s) => s.clearCart);

  const subtotal = hasMounted ? getTotalPrice() : 0;
  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total    = subtotal + delivery;

  const [form, setForm] = useState<CheckoutForm>({
    fullName: '',
    address:  '',
    phone:    '',
    paymentMethod: 'credit',
    notes: '',
  });
  const [errors, setErrors]   = useState<Partial<CheckoutForm>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Partial<CheckoutForm> = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.address.trim())  e.address  = 'Address is required';
    if (!form.phone.trim())    e.phone    = 'Phone number is required';
    else if (!/^\+?[\d\s\-()]{8,}$/.test(form.phone)) e.phone = 'Invalid phone number';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    clearCart();
    router.push('/order-success');
  };

  const field = (
    name: keyof CheckoutForm,
    label: string,
    icon: React.ReactNode,
    type = 'text',
    placeholder = ''
  ) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>
        <input
          type={type}
          value={(form[name] as string) ?? ''}
          onChange={(e) => {
            setForm({ ...form, [name]: e.target.value });
            if (errors[name]) setErrors({ ...errors, [name]: undefined });
          }}
          placeholder={placeholder}
          className={`w-full pl-10 pr-4 py-3.5 rounded-2xl border text-sm text-gray-800 placeholder-gray-400 outline-none transition-all ${
            errors[name]
              ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-100'
              : 'border-gray-200 bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-100'
          }`}
        />
      </div>
      {errors[name] && (
        <p className="text-red-500 text-xs mt-1 ml-1">{errors[name]}</p>
      )}
    </div>
  );

  if (hasMounted && items.length === 0) {
    return (
      <main className="min-h-screen bg-cream">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 pt-28 pb-20 text-center">
          <div className="text-7xl mb-5">🛒</div>
          <h2 className="font-syne font-bold text-2xl text-gray-700 mb-3">Nothing to checkout</h2>
          <p className="text-gray-400 mb-8">Your cart is empty. Add some items first!</p>
          <Link href="/products" className="ui-button-primary">Browse Menu</Link>
        </div>
        <Footer />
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
          className="mb-8 flex items-center gap-4"
        >
          <Link href="/cart" className="w-10 h-10 rounded-xl bg-white shadow-card flex items-center justify-center text-gray-600 hover:text-primary-500 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="font-syne font-bold text-4xl text-gray-900">
              Check<span className="text-gradient">out</span>
            </h1>
            <p className="text-gray-400 mt-0.5">Complete your order details below</p>
          </div>
        </motion.div>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-5 gap-8">

            {/* ── Form (left) ─────────────────────── */}
            <div className="lg:col-span-3 space-y-6">

              {/* Delivery info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-3xl p-6 shadow-card space-y-4"
              >
                <h2 className="font-syne font-bold text-gray-900 text-lg flex items-center gap-2">
                  <span className="w-7 h-7 bg-primary-100 text-primary-500 rounded-lg flex items-center justify-center text-sm">1</span>
                  Delivery Details
                </h2>
                {field('fullName', 'Full Name',       <User size={16} />,    'text', 'John Doe')}
                {field('address',  'Delivery Address', <MapPin size={16} />, 'text', 'Jl. Sudirman No. 123, Jakarta')}
                {field('phone',    'Phone Number',     <Phone size={16} />,  'tel',  '+62 812 3456 7890')}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Order Notes <span className="font-normal text-gray-400">(optional)</span>
                  </label>
                  <textarea
                    value={form.notes ?? ''}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Special instructions, allergies, or preferences…"
                    rows={3}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all resize-none"
                  />
                </div>
              </motion.div>

              {/* Payment */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-3xl p-6 shadow-card"
              >
                <h2 className="font-syne font-bold text-gray-900 text-lg flex items-center gap-2 mb-4">
                  <span className="w-7 h-7 bg-primary-100 text-primary-500 rounded-lg flex items-center justify-center text-sm">2</span>
                  Payment Method
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {paymentMethods.map((pm) => (
                    <label
                      key={pm.value}
                      className={`flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                        form.paymentMethod === pm.value
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 bg-gray-50 hover:border-primary-200'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={pm.value}
                        checked={form.paymentMethod === pm.value}
                        onChange={() => setForm({ ...form, paymentMethod: pm.value as CheckoutForm['paymentMethod'] })}
                        className="sr-only"
                      />
                      <span className={form.paymentMethod === pm.value ? 'text-primary-500' : 'text-gray-400'}>
                        {pm.icon}
                      </span>
                      <div>
                        <p className={`font-semibold text-sm ${form.paymentMethod === pm.value ? 'text-primary-700' : 'text-gray-700'}`}>
                          {pm.label}
                        </p>
                        <p className="text-gray-400 text-xs">{pm.desc}</p>
                      </div>
                      {form.paymentMethod === pm.value && (
                        <div className="ml-auto w-5 h-5 rounded-full bg-primary-500 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-white" />
                        </div>
                      )}
                    </label>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* ── Order Summary (right) ────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-3xl p-6 shadow-card sticky top-24">
                <h2 className="font-syne font-bold text-gray-900 text-lg mb-5">Order Summary</h2>

                {/* Items */}
                <div className="space-y-3 mb-5 max-h-56 overflow-y-auto pr-1">
                  {hasMounted && items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                        <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} sizes="48px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-800 text-sm line-clamp-1">{item.name}</p>
                        <p className="text-gray-400 text-xs">× {item.quantity}</p>
                      </div>
                      <p className="font-bold text-gray-900 text-sm flex-shrink-0">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-dashed border-gray-200 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span>
                    <span className="font-semibold text-gray-800">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Delivery</span>
                    {delivery === 0
                      ? <span className="font-semibold text-green-600">FREE</span>
                      : <span className="font-semibold text-gray-800">${delivery.toFixed(2)}</span>}
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-100">
                    <span className="font-syne font-bold text-gray-900">Total</span>
                    <span className="font-syne font-bold text-primary-500 text-xl">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileTap={{ scale: 0.97 }}
                  className="ui-button-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      Placing Order…
                    </>
                  ) : (
                    <>
                      Place Order <ChevronRight size={18} />
                    </>
                  )}
                </motion.button>

                <div className="flex items-center justify-center gap-1.5 mt-4 text-xs text-gray-400">
                  <ShieldCheck size={13} className="text-green-500" />
                  Secured by 256-bit SSL encryption
                </div>
              </div>
            </motion.div>

          </div>
        </form>
      </div>
      <Footer />
    </main>
  );
}

