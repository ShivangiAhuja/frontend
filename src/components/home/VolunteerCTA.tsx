'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';

export const VolunteerCTA: React.FC = () => {
  return (
    <section className="relative py-24 overflow-hidden z-20 bg-slate-900">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#15803d_1px,transparent_1px)] [background-size:16px_16px]" />
      
      <div className="max-w-5xl mx-auto px-4 md:px-8 text-center relative z-10 flex flex-col items-center gap-6">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-bold uppercase tracking-widest text-primary-400 bg-primary-950/40 border border-primary-800/40 px-3.5 py-1.5 rounded-full"
        >
          Make A Hands-On Difference
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-2xl"
        >
          Become a Catalyst of Social Change Today
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-400 text-base md:text-lg max-w-xl leading-relaxed"
        >
          Join our volunteer network to support teaching kids, distributing food drives, running blood donation camps, or assisting animal rescues in your city.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-4 justify-center mt-4"
        >
          <Link href="/volunteer">
            <Button variant="accent" size="lg">
              Apply to Volunteer
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" size="lg" className="text-white border-slate-700 hover:bg-slate-800">
              Get In Touch
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default VolunteerCTA;
