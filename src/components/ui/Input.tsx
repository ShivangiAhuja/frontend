'use client';

import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  multiline?: boolean;
  rows?: number;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement & HTMLTextAreaElement, InputProps>(
  ({ className, label, error, helperText, multiline = false, rows = 4, icon, ...props }, ref) => {
    const inputClasses = cn(
      'w-full px-4 py-2.5 rounded-xl border bg-white/50 focus:bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200',
      error ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-primary-500',
      icon ? 'pl-11' : '',
      className
    );

    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-slate-700 select-none">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {icon && (
            <div className="absolute left-3.5 text-slate-400 pointer-events-none flex items-center justify-center">
              {icon}
            </div>
          )}
          {multiline ? (
            <textarea
              className={inputClasses}
              rows={rows}
              ref={ref as any}
              {...(props as any)}
            />
          ) : (
            <input
              className={inputClasses}
              ref={ref as any}
              {...(props as any)}
            />
          )}
        </div>
        {error && (
          <span className="text-xs text-red-500 font-medium">
            {error}
          </span>
        )}
        {!error && helperText && (
          <span className="text-xs text-slate-400">
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
