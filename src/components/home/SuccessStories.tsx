'use client';

import React from 'react';
import { SectionHeading } from '../shared/SectionHeading';
import { ImageCarousel } from '../shared/ImageCarousel';

export const SuccessStories: React.FC = () => {
  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=800',
      title: 'Ramesh is going to School!',
      description: 'Thanks to the Child Education Initiative, Ramesh received educational support and has successfully enrolled in high school, breaking his family\'s cycle of poverty.',
    },
    {
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800',
      title: 'Nutrition Program Feed 10,000 Children',
      description: 'Our regular food distribution drives in slums have successfully eradicated hunger for thousands of families during the drought crisis.',
    },
    {
      image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800',
      title: 'Dignified shelter for Grandmother Savitri',
      description: 'Abandoned on streets, Savitri Devi now resides in our old age supported home, receiving daily healthcare, warmth, and fresh meals.',
    },
  ];

  return (
    <section className="py-20 bg-white relative z-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          title="Lives We Have Changed"
          subtitle="Success Stories"
        />

        <div className="max-w-4xl mx-auto">
          <ImageCarousel
            slides={slides}
            autoplay={true}
            interval={6000}
            className="h-[450px]"
          />
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
