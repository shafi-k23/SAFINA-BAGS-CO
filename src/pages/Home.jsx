import React from 'react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import Carousel from '../Carousel';
import RecentOrdersGallery from '../components/RecentOrdersGallery';
import ReviewsPreview from '../components/ReviewsPreview';

import MobileNextStep from '../components/MobileNextStep';

export default function Home() {
  return (
    <div className="home-page pt-1 md:pt-4">
      <SEO 
        title="Safina Bags | Premium B2B Backpack Manufacturers in Bengaluru"
        description="Leading B2B backpack manufacturers based in Bengaluru. Custom-branded corporate laptop bags, travel backpacks, and premium bulk orders."
        url="https://www.safinabags.com/"
      />
      <Hero />
      <div className="my-2 md:my-4">
        <Carousel />
      </div>
      <RecentOrdersGallery />
      <ReviewsPreview />
      <MobileNextStep 
        primaryText="Explore Our Products" 
        primaryTo="/manufacturing"
      />
    </div>
  );
}
