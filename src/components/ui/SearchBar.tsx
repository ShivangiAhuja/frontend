'use client';

import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  onSearch: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  placeholder = 'Search campaigns, blogs...',
  className,
}) => {
  const [value, setValue] = useState('');

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      onSearch(value);
    }, 450);

    return () => clearTimeout(delayDebounceFn);
  }, [value, onSearch]);

  return (
    <div className={cn('relative w-full max-w-md', className)}>
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
      <input
        type="text"
        className="w-full pl-11 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white/50 focus:bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      {value && (
        <button
          onClick={() => setValue('')}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 p-0.5 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
