'use client';

import React from 'react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { TEAM_MEMBERS } from '@/lib/constants';
import { Card } from '@/components/ui/Card';
import { motion } from 'framer-motion';
import { Award, Compass, Eye, Heart, Target } from 'lucide-react';

export default function AboutPage() {
  const milestones = [
    { year: '2022', title: 'Platform Foundation', desc: 'Nav Disha was established by Dr. Ananya Sharma with a core group of 10 educators in Delhi slums.' },
    { year: '2023', title: 'Nutrition Program Launch', desc: 'Distributed our first 10,000 cooked meals and set up emergency mobile food vans.' },
    { year: '2024', title: 'Animal Rescue Expansion', desc: 'Built a dedicated veterinary ambulance rescue system, responding to over 100+ calls daily.' },
    { year: '2025', title: 'National Recognition', desc: 'Received Delhi Welfare Society Award for exceptional community transformation.' },
  ];

  return (
    <div className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-16">
        
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <SectionHeading
              title="Lighting The Path Of Hope Since 2022"
              subtitle="Our Origin Story"
              align="left"
              className="mb-0"
            />
            <p className="text-sm text-slate-500 leading-relaxed">
              Nav Disha started as a simple weekend tutorial program in temporary shelters, teaching alphabet and math skills to daily wage workers' kids. Seeing the children study on empty stomachs, we quickly expanded to feeding programs, realizing that true empowerment is multi-dimensional.
            </p>
            <p className="text-sm text-slate-500 leading-relaxed">
              Today, Nav Disha is a registered national trust supporting education, healthcare checkups, abandoned elderly shelters, street animal surgeries, and immediate disaster relief materials drives across NCR and neighboring states.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-2xl h-[340px] bg-slate-100"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600"
              alt="Nav Disha activities"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="flex flex-col gap-8">
          <SectionHeading title="Our Journey Milestones" subtitle="Timeline" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border rounded-2xl p-6 shadow-sm flex flex-col gap-3 relative"
              >
                <div className="absolute -top-3.5 left-6 bg-primary-600 text-white font-extrabold text-xs px-3 py-1.5 rounded-full shadow">
                  {m.year}
                </div>
                <h4 className="font-bold text-slate-800 text-base mt-2">{m.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div className="flex flex-col gap-8">
          <SectionHeading title="Leaders Driving the Impact" subtitle="Our Team" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_MEMBERS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="text-center items-center flex flex-col gap-4 p-6 bg-white h-full justify-start shadow-md hover:shadow-lg">
                  <div className="h-28 w-28 rounded-full overflow-hidden border-2 border-slate-100 shadow">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={t.image} alt={t.name} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-base">{t.name}</h4>
                    <span className="text-xs text-primary-600 font-semibold">{t.role}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">{t.bio}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
