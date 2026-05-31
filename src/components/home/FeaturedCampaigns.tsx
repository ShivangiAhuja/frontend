'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Progress } from '../ui/Progress';
import { SectionHeading } from '../shared/SectionHeading';
import { Campaign } from '@/types';
import api from '@/lib/api';
import { Users } from 'lucide-react';
import { motion } from 'framer-motion';

export const FeaturedCampaigns: React.FC = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await api.get('/campaigns/featured');
        const data = response.data.data || response.data;
        if (Array.isArray(data) && data.length > 0) {
          setCampaigns(data);
        } else {
          // Mock fallback
          setCampaigns(getMockFeatured());
        }
      } catch (error) {
        console.error('Featured campaigns fetch failed, using fallback mocks:', error);
        setCampaigns(getMockFeatured());
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-20 bg-slate-50 relative z-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          title="Urgent Fundraising Causes"
          subtitle="Featured Campaigns"
        />

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-[420px] rounded-2xl bg-white border animate-pulse p-6 flex flex-col justify-between">
                <div className="bg-slate-200 h-44 rounded-xl mb-4" />
                <div className="bg-slate-200 h-6 w-3/4 rounded-md mb-2" />
                <div className="bg-slate-200 h-4 w-full rounded-md mb-4" />
                <div className="bg-slate-200 h-8 w-full rounded-md" />
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {campaigns.map((campaign) => (
              <motion.div key={campaign.id} variants={cardVariants}>
                <Card
                  imageUrl={campaign.cover_image_url}
                  imageAlt={campaign.title}
                  className="h-full flex flex-col justify-between"
                >
                  <div className="flex flex-col gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary-700 bg-primary-50 px-2.5 py-1 rounded-full w-fit">
                      {campaign.category}
                    </span>
                    <h3 className="text-xl font-bold text-slate-800 line-clamp-1">
                      {campaign.title}
                    </h3>
                    <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                      {campaign.description}
                    </p>
                  </div>

                  <div className="my-6">
                    <Progress
                      value={campaign.raised_amount}
                      target={campaign.goal_amount}
                    />
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100/80 pt-4 mt-auto">
                    <span className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
                      <Users className="h-4 w-4 text-slate-400" />
                      {campaign.donor_count} Supporters
                    </span>
                    <Link href={`/campaigns/${campaign.slug}`}>
                      <Button variant="primary" size="sm">
                        Donate Now
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

function getMockFeatured(): Campaign[] {
  return [
    {
      id: '1',
      title: 'Child Education Initiative',
      slug: 'child-education-initiative',
      description: 'Support underprivileged children with books, uniforms, tuition fees, and digital learning devices to ensure their educational journey never stops.',
      cover_image_url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400',
      goal_amount: 250000,
      raised_amount: 145000,
      currency: 'INR',
      status: 'active',
      category: 'education',
      start_date: '2026-05-30',
      is_featured: true,
      donor_count: 142,
      created_at: '2026-05-30',
    },
    {
      id: '2',
      title: 'Elderly Care & Shelter Support',
      slug: 'elderly-care-support',
      description: 'Provide shelter, medical health support checkups, nutrition, and psychological care to abandoned senior citizens in Nav Disha rehabilitation centers.',
      cover_image_url: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=400',
      goal_amount: 150000,
      raised_amount: 85000,
      currency: 'INR',
      status: 'active',
      category: 'elderly',
      start_date: '2026-05-30',
      is_featured: true,
      donor_count: 85,
      created_at: '2026-05-30',
    },
    {
      id: '3',
      title: 'Women Skill Training & Empowerment',
      slug: 'women-empowerment',
      description: 'Funding tailoring machine installations, sewing workshops, basic accounting classes, and self-help group setups for women.',
      cover_image_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
      goal_amount: 200000,
      raised_amount: 52000,
      currency: 'INR',
      status: 'active',
      category: 'women',
      start_date: '2026-05-30',
      is_featured: true,
      donor_count: 59,
      created_at: '2026-05-30',
    },
  ];
}

export default FeaturedCampaigns;
