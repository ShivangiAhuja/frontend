import React from 'react';
import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'rect' | 'circle' | 'text';
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className,
  variant = 'rect',
}) => {
  return (
    <div
      className={cn(
        'animate-shimmer rounded-xl bg-slate-100/80',
        variant === 'circle' ? 'rounded-full' : '',
        variant === 'text' ? 'h-4 w-3/4 rounded-md' : '',
        className
      )}
    />
  );
};

export default Skeleton;
