'use client';

import React from 'react';
import { STATS } from '@/lib/constants';
import { AnimatedCounter } from '../shared/AnimatedCounter';
import { GraduationCap, Heart, PawPrint, UtensilsCrossed } from 'lucide-react';

export const StatsCounter: React.FC = () => {
  const iconMap: { [key: string]: React.ReactNode } = {
    GraduationCap: <GraduationCap className="h-6 w-6 text-primary-600" />,
    UtensilsCrossed: <UtensilsCrossed className="h-6 w-6 text-secondary-600" />,
    PawPrint: <PawPrint className="h-6 w-6 text-accent-600" />,
    Heart: <Heart className="h-6 w-6 text-red-500" />,
  };

  return (
    <section className="py-12 bg-white border-y border-slate-100 relative z-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, index) => (
            <div
              key={`stat-${index}`}
              className="flex flex-col items-center text-center p-4 border border-slate-50 rounded-2xl hover:bg-slate-50/50 transition-colors"
            >
              <div className="bg-slate-100 p-3.5 rounded-2xl mb-4 flex items-center justify-center">
                {iconMap[stat.icon]}
              </div>
              <div className="text-3xl font-extrabold tracking-tight text-slate-800 mb-1">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
