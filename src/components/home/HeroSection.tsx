'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { Heart, ArrowRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20 bg-slate-50">
      {/* Background blobs / circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary-700 bg-primary-50 px-3.5 py-2 rounded-full w-fit">
            <Heart className="h-3.5 w-3.5 fill-current" />
            Support A Noble Cause
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-800 leading-tight">
            Lighting the Path of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">Hope & Dignity</span>
          </h1>
          <p className="text-base md:text-lg text-slate-500 leading-relaxed max-w-xl">
            Nav Disha works towards education, hunger eradication, healthcare support, animal rescue, and shelter programs for vulnerable communities across India. Join us in making a sustainable impact.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-2">
            <Link href="/campaigns">
              <Button variant="accent" size="lg" className="flex items-center gap-2">
                Donate Now
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/volunteer">
              <Button variant="outline" size="lg">
                Join As Volunteer
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Right Gallery Collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex items-center justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-md h-[400px]">
            {/* Main Image */}
            <div className="absolute top-0 right-0 w-72 h-[320px] rounded-2xl overflow-hidden shadow-2xl z-10 border-4 border-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400"
                alt="Children helped"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Secondary Image */}
            <div className="absolute bottom-0 left-0 w-60 h-[220px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=350"
                alt="Elderly support"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative dot grid */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-slate-200 rounded-lg -z-10 grid grid-cols-4 gap-2 p-2 opacity-60">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
