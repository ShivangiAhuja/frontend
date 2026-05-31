'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface ProgressProps {
  value: number; // raised amount
  target: number; // goal amount
  currency?: string;
  showText?: boolean;
  className?: string;
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  target,
  currency = 'INR',
  showText = true,
  className,
}) => {
  const percentage = target > 0 ? Math.min(Math.round((value / target) * 100), 100) : 0;

  return (
    <div className={cn('w-full flex flex-col gap-2', className)}>
      <div className="relative w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
        />
      </div>
      {showText && (
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-primary-700">
            {formatCurrency(value, currency)} raised ({percentage}%)
          </span>
          <span className="text-slate-400">
            Goal: {formatCurrency(target, currency)}
          </span>
        </div>
      )}
    </div>
  );
};

export default Progress;
