'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Truck, Flame, Leaf, HeadphonesIcon } from 'lucide-react';

const features = [
  {
    icon:  <Truck size={28} />,
    emoji: '\u{1F69A}',
    title: 'Lightning Delivery',
    desc:  'From our kitchen to your door in 30 minutes or less, every time.',
    color: 'bg-orange-100 text-primary-500',
    bg:    'bg-orange-50',
  },
  {
    icon:  <Leaf size={28} />,
    emoji: '\u{1F96C}',
    title: 'Fresh Ingredients',
    desc:  'We source locally every morning. No frozen shortcuts, ever.',
    color: 'bg-green-100 text-green-600',
    bg:    'bg-green-50',
  },
  {
    icon:  <Flame size={28} />,
    emoji: '\u{1F525}',
    title: 'Made to Order',
    desc:  'Every dish is prepared fresh when you order — not in advance.',
    color: 'bg-red-100 text-red-500',
    bg:    'bg-red-50',
  },
  {
    icon:  <HeadphonesIcon size={28} />,
    emoji: '\u{1F3A7}',
    title: '24/7 Support',
    desc:  'Our team is always on standby to help with any order issue.',
    color: 'bg-blue-100 text-blue-500',
    bg:    'bg-blue-50',
  },
];

export default function WhyChooseUs() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="page-container">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-primary-500 font-semibold text-sm mb-2">
            ✨ Why FreshBite?
          </span>
          <h2 className="section-title">
            We Make It <span className="text-gradient">Easy</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Great food deserves a great experience. Here&apos;s what sets us apart.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
              whileHover={{ y: -6 }}
              className={`${f.bg} rounded-3xl p-6 shadow-card group`}
            >
              <div className={`w-14 h-14 rounded-2xl ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                {f.icon}
              </div>
              <h3 className="font-syne font-bold text-gray-900 text-lg mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

