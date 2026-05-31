'use client';

import React from 'react';
import { SectionHeading } from '../shared/SectionHeading';
import { Card } from '../ui/Card';
import { Heart, Eye, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export const MissionVision: React.FC = () => {
  const points = [
    {
      title: 'Our Mission',
      description: 'To empower underprivileged communities by providing access to qualitative education, nutritional food, medical checkups, animal welfare, and immediate disaster relief.',
      icon: <Heart className="h-6 w-6 text-primary-600" />,
      color: 'bg-primary-50',
    },
    {
      title: 'Our Vision',
      description: 'An inclusive society where every individual lives with dignity and respect, having equal access to human growth resources, and stray animals are co-sheltered safely.',
      icon: <Eye className="h-6 w-6 text-secondary-600" />,
      color: 'bg-secondary-50',
    },
    {
      title: 'Our Core Values',
      description: 'We believe in complete financial transparency, radical integrity, deep empathy, public accountability, and community-driven actions in every dollar spent.',
      icon: <Award className="h-6 w-6 text-accent-600" />,
      color: 'bg-accent-50',
    },
  ];

  return (
    <section className="py-20 bg-slate-50 relative z-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          title="Why Nav Disha Exists"
          subtitle="Mission & Vision"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {points.map((pt, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="h-full flex flex-col gap-4 text-center items-center justify-start p-8">
                <div className={`${pt.color} p-4 rounded-2xl flex items-center justify-center`}>
                  {pt.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800">{pt.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{pt.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
