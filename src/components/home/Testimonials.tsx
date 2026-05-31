'use client';

import React, { useState } from 'react';
import { SectionHeading } from '../shared/SectionHeading';
import { Card } from '../ui/Card';
import { Quote, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: 'Vikram Malhotra',
      role: 'Regular Donor',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
      comment: 'Nav Disha\'s transparency tracker is revolutionary. I can see exactly where my money is spent, down to the food grain invoices. It builds immense trust.',
      stars: 5,
    },
    {
      name: 'Sneha Rao',
      role: 'Active Volunteer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
      comment: 'Being part of Nav Disha’s blood donation camps and animal rescues has changed my outlook on social work. Their operations are extremely professional and caring.',
      stars: 5,
    },
    {
      name: 'Karan Johar',
      role: 'Corporate Partner',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120',
      comment: 'We partner with Nav Disha for our CSR activities. Their impact metrics, audit reports, and on-ground volunteer strength are unmatched. A premium NGO.',
      stars: 5,
    },
  ];

  const [active, setActive] = useState(0);

  return (
    <section className="py-20 bg-white relative z-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          title="What Our Supporters Say"
          subtitle="Testimonials"
        />

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="p-8 md:p-12 relative flex flex-col md:flex-row items-center gap-8 shadow-xl">
                <Quote className="absolute top-6 left-6 h-12 w-12 text-primary-100 -z-10" />
                
                {/* Avatar */}
                <div className="h-24 w-24 rounded-full overflow-hidden flex-shrink-0 border-4 border-slate-100 shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={reviews[active].avatar}
                    alt={reviews[active].name}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-1 text-orange-400">
                    {Array.from({ length: reviews[active].stars }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-base text-slate-600 italic leading-relaxed">
                    "{reviews[active].comment}"
                  </p>
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg leading-tight">
                      {reviews[active].name}
                    </h4>
                    <span className="text-xs font-semibold text-slate-400">
                      {reviews[active].role}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setActive(index)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active === index ? 'w-6 bg-primary-600' : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
