'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  align = 'center',
  className,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className={cn(
        'flex flex-col gap-3.5 mb-12',
        align === 'center' ? 'items-center text-center' : '',
        align === 'right' ? 'items-end text-right' : '',
        className
      )}
    >
      {subtitle && (
        <span className="text-xs font-bold uppercase tracking-widest text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full leading-none">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-800 leading-tight">
        {title}
      </h2>
      <div className="h-1 w-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full" />
    </motion.div>
  );
};

export default SectionHeading;
