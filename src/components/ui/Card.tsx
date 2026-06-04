'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'glass' | 'solid' | 'outlined';
  hoverEffect?: boolean;
  onClick?: () => void;
  imageUrl?: string;
  imageAlt?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  variant = 'glass',
  hoverEffect = true,
  onClick,
  imageUrl,
  imageAlt = 'Card Image',
}) => {
  const isClickable = !!onClick;
  
  const baseClasses = 'rounded-2xl overflow-hidden transition-all duration-300';
  
  const variantClasses = {
    glass: 'glass',
    solid: 'bg-white shadow-md border border-slate-100',
    outlined: 'border border-slate-200 bg-transparent',
  };

  const motionProps = hoverEffect
    ? {
        whileHover: { y: -5, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' },
        transition: { type: 'spring' as const, stiffness: 300, damping: 20 },
      }
    : {};

  if (hoverEffect) {
    return (
      <motion.div
        className={cn(
          baseClasses,
          variantClasses[variant],
          isClickable ? 'cursor-pointer' : '',
          className
        )}
        onClick={onClick}
        {...motionProps}
      >
        {imageUrl && (
          <div className="relative h-48 w-full overflow-hidden bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={imageAlt}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              loading="lazy"
            />
          </div>
        )}
        <div className="p-6">{children}</div>
      </motion.div>
    );
  }

  return (
    <div
      className={cn(
        baseClasses,
        variantClasses[variant],
        isClickable ? 'cursor-pointer' : '',
        className
      )}
      onClick={onClick}
    >
      {imageUrl && (
        <div className="relative h-48 w-full overflow-hidden bg-slate-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={imageAlt}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
};

export default Card;
