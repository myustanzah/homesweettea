import React from 'react';
import { Truck, Star, ShieldCheck } from 'lucide-react';

export const floatingItems = [
  { emoji: '\u{1F354}', top: '12%', left: '8%', delay: 0 },
  { emoji: '\u{1F355}', top: '20%', right: '5%', delay: 0.4 },
  { emoji: '\u{1F964}', bottom: '25%', left: '6%', delay: 0.8 },
  { emoji: '\u{1F369}', bottom: '18%', right: '8%', delay: 1.2 },
  { emoji: '\u{1F32E}', top: '55%', left: '3%', delay: 0.6 },
];

export const stats: { icon: React.ReactNode; value: string; label: string }[] = [
  { icon: <Truck size={18} />,       
    value: '30 min',  
    label: 'Avg delivery' 
},
  { icon: <Star size={18} />,        value: '4.9 ★',   label: 'Rating'       },
  { icon: <ShieldCheck size={18} />, value: '10k+',    label: 'Happy orders' },
];

export const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};