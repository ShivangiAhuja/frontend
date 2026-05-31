'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Slide {
  image: string;
  title?: string;
  description?: string;
}

interface ImageCarouselProps {
  slides: Slide[];
  autoplay?: boolean;
  interval?: number; // interval in ms
  className?: string;
  showOverlay?: boolean;
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({
  slides,
  autoplay = true,
  interval = 5000,
  className,
  showOverlay = true,
}) => {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(nextSlide, interval);
    return () => clearInterval(timer);
  }, [autoplay, interval, nextSlide]);

  if (!slides || slides.length === 0) return null;

  return (
    <div className={cn('relative overflow-hidden w-full h-[400px] rounded-2xl shadow-xl group', className)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0 w-full h-full bg-slate-900"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slides[current].image}
            alt={slides[current].title || 'Slide'}
            className="w-full h-full object-cover opacity-80"
          />
          {showOverlay && (
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent" />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Slide Text Content */}
      {(slides[current].title || slides[current].description) && (
        <div className="absolute bottom-10 left-10 right-10 z-10 text-white max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-2"
            >
              {slides[current].title && (
                <h3 className="text-xl md:text-2xl font-bold font-heading leading-tight drop-shadow-md">
                  {slides[current].title}
                </h3>
              )}
              {slides[current].description && (
                <p className="text-sm text-slate-200 leading-relaxed font-body drop-shadow-md">
                  {slides[current].description}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-xl bg-white/20 backdrop-blur-md hover:bg-white/40 text-white transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-xl bg-white/20 backdrop-blur-md hover:bg-white/40 text-white transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={cn(
              'h-2 rounded-full transition-all duration-300 cursor-pointer',
              current === index ? 'w-6 bg-primary-500' : 'w-2 bg-white/50 hover:bg-white'
            )}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;
