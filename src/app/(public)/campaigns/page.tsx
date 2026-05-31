'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Progress } from '@/components/ui/Progress';
import { SearchBar } from '@/components/ui/SearchBar';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Campaign } from '@/types';
import api from '@/lib/api';
import { CAMPAIGN_CATEGORIES } from '@/lib/constants';
import { Heart, Users } from 'lucide-react';
import Link from 'next/link';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const fetchCampaigns = async (queryText: string, catVal: string | null) => {
    setLoading(true);
    try {
      const response = await api.get('/campaigns', {
        params: {
          search: queryText || undefined,
          category: catVal || undefined,
        },
      });
      const data = response.data.data || response.data;
      if (data && Array.isArray(data.items)) {
        setCampaigns(data.items);
      } else {
        setCampaigns(getMockAllCampaigns(queryText, catVal));
      }
    } catch (error) {
      console.error('Failed to fetch campaigns, using local mock data:', error);
      setCampaigns(getMockAllCampaigns(queryText, catVal));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns(search, selectedCategory);
  }, [search, selectedCategory]);

  return (
    <div className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          title="Our Ongoing Causes"
          subtitle="Donation Campaigns"
        />

        {/* Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <SearchBar onSearch={(val) => setSearch(val)} placeholder="Search fundraising causes..." />
          
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                selectedCategory === null
                  ? 'bg-primary-600 text-white border-primary-600 shadow-md shadow-primary-600/10'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              All Causes
            </button>
            {CAMPAIGN_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  selectedCategory === cat.value
                    ? 'bg-primary-600 text-white border-primary-600 shadow-md shadow-primary-600/10'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid List */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-[420px] rounded-2xl bg-white border animate-pulse p-6 flex flex-col justify-between">
                <div className="bg-slate-200 h-44 rounded-xl mb-4" />
                <div className="bg-slate-200 h-6 w-3/4 rounded-md mb-2" />
                <div className="bg-slate-200/60 h-4 w-full rounded-md mb-4" />
                <div className="bg-slate-200 h-8 w-full rounded-md" />
              </div>
            ))}
          </div>
        ) : campaigns.length === 0 ? (
          <div className="text-center py-16 bg-white border border-slate-100 rounded-2xl p-8 max-w-md mx-auto">
            <Heart className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-800 mb-2">No campaigns found</h3>
            <p className="text-sm text-slate-400">Try adjusting your filters or search keywords to find other causes.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {campaigns.map((c) => (
              <Card
                key={c.id}
                imageUrl={c.cover_image_url}
                imageAlt={c.title}
                className="h-full flex flex-col justify-between"
              >
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary-700 bg-primary-50 px-2.5 py-1 rounded-full w-fit">
                    {c.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-800 line-clamp-1">
                    {c.title}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                    {c.description}
                  </p>
                </div>

                <div className="my-6">
                  <Progress
                    value={c.raised_amount}
                    target={c.goal_amount}
                  />
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                  <span className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
                    <Users className="h-4 w-4 text-slate-400" />
                    {c.donor_count} Supporters
                  </span>
                  <Link href={`/campaigns/${c.slug}`}>
                    <Button variant="primary" size="sm">
                      Donate Now
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function getMockAllCampaigns(search: string, category: string | null): Campaign[] {
  const all = [
    {
      id: '1',
      title: 'Child Education Initiative',
      slug: 'child-education-initiative',
      description: 'Support underprivileged children with books, uniforms, tuition fees, and digital learning devices to ensure their educational journey never stops.',
      cover_image_url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400',
      goal_amount: 250000,
      raised_amount: 145000,
      currency: 'INR',
      status: 'active' as const,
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
      status: 'active' as const,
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
      status: 'active' as const,
      category: 'women',
      start_date: '2026-05-30',
      is_featured: true,
      donor_count: 59,
      created_at: '2026-05-30',
    },
    {
      id: '4',
      title: 'Stray Animal Rescue Drives',
      slug: 'stray-animal-rescue-drives',
      description: 'Funding ambulance rescues, operations, vaccinations, and shelter feeding programs for stray animals and birds.',
      cover_image_url: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=400',
      goal_amount: 100000,
      raised_amount: 12000,
      currency: 'INR',
      status: 'active' as const,
      category: 'animal',
      start_date: '2026-05-30',
      is_featured: false,
      donor_count: 9,
      created_at: '2026-05-30',
    },
    {
      id: '5',
      title: 'Emergency Food Distribution Slums',
      slug: 'food-distribution',
      description: 'Providing dry ration kits and cooked meals to marginalized daily wage workers in slum areas.',
      cover_image_url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400',
      goal_amount: 120000,
      raised_amount: 95000,
      currency: 'INR',
      status: 'active' as const,
      category: 'food',
      start_date: '2026-05-30',
      is_featured: false,
      donor_count: 67,
      created_at: '2026-05-30',
    },
    {
      id: '6',
      title: 'Flood Relief Materials Campaign',
      slug: 'emergency-relief',
      description: 'Distributing clean drinking water, medicines, blankets, hygiene kits, and emergency shelters to families affected by monsoon floods.',
      cover_image_url: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=400',
      goal_amount: 300000,
      raised_amount: 280000,
      currency: 'INR',
      status: 'active' as const,
      category: 'emergency',
      start_date: '2026-05-30',
      is_featured: false,
      donor_count: 220,
      created_at: '2026-05-30',
    },
  ];

  return all.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category ? c.category === category : true;
    return matchesSearch && matchesCategory;
  });
}
