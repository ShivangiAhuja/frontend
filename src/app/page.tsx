import { HeroSection } from '@/components/home/HeroSection';
import { StatsCounter } from '@/components/home/StatsCounter';
import { FeaturedCampaigns } from '@/components/home/FeaturedCampaigns';
import { MissionVision } from '@/components/home/MissionVision';
import { SuccessStories } from '@/components/home/SuccessStories';
import { Testimonials } from '@/components/home/Testimonials';
import { VolunteerCTA } from '@/components/home/VolunteerCTA';
import { Partners } from '@/components/home/Partners';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <StatsCounter />
      <MissionVision />
      <FeaturedCampaigns />
      <SuccessStories />
      <Testimonials />
      <VolunteerCTA />
      <Partners />
    </div>
  );
}
