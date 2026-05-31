'use client';

import React from 'react';
import { SectionHeading } from '../shared/SectionHeading';
import { motion } from 'framer-motion';

export const Partners: React.FC = () => {
  const brands = [
    { name: 'Tata Trusts', logo: 'https://images.unsplash.com/photo-1614680376593-902f74fa0d41?auto=format&fit=crop&q=80&w=120' },
    { name: 'Reliance Foundation', logo: 'https://images.unsplash.com/photo-1614680376739-414d95ff43df?auto=format&fit=crop&q=80&w=120' },
    { name: 'Bill & Melinda Gates', logo: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=120' },
    { name: 'Azim Premji Philanthropy', logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=120' },
  ];

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-100 relative z-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center flex flex-col gap-8">
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Trusted Partners & Supporters
        </span>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
          {brands.map((b, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, opacity: 0.9 }}
              className="flex items-center justify-center h-12 w-32 border bg-white rounded-xl shadow-sm p-3 font-bold text-slate-500 text-sm select-none"
            >
              {b.name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
