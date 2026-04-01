import React from 'react'
import HeroSection from '@/components/pages/hero-section';
import ImpactReport from '@/components/pages/impact-section';
import AnimatedCauses from '@/components/pages/causes';
import StoriesCarousel from '@/components/pages/storycarousal';
import JoinUsPage from '@/components/pages/joinus';
import CharityLanding from '@/components/pages/helpcarousal';

export default function Home() {


  return (
    <div>

      {/* Hero section */}
      <HeroSection />
      {/* helpcharity */}
      <CharityLanding />
      {/* causes */}
      <AnimatedCauses />
      {/* impact  */}
      <ImpactReport />
      {/* stories  */}
      <StoriesCarousel />
      {/* join-us */}
      <JoinUsPage />
    </div>
  )
}
