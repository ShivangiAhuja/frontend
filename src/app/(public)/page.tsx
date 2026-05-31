import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import StatsCounter from '@/components/home/StatsCounter';
import FeaturedCampaigns from '@/components/home/FeaturedCampaigns';
import SuccessStories from '@/components/home/SuccessStories';
import MissionVision from '@/components/home/MissionVision';
import Testimonials from '@/components/home/Testimonials';
import VolunteerCTA from '@/components/home/VolunteerCTA';
import Partners from '@/components/home/Partners';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <StatsCounter />
      <FeaturedCampaigns />
      <SuccessStories />
      <MissionVision />
      <Testimonials />
      <VolunteerCTA />
      <Partners />
    </div>
  );
}
