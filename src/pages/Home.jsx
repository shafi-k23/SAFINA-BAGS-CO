import React from 'react';
import SEO from '../components/SEO';
import { StudioDesk } from '../components/directory';
import { FactoryFeature } from '../components/showroom';
import { DispatchGallery } from '../components/dispatch-gallery';
import ReviewsPreview from '../components/ReviewsPreview';

import MobileNextStep from '../components/MobileNextStep';

export default function Home() {
  return (
    <div className="home-page studio-home">
      <SEO 
        title="Custom Backpack Manufacturer in Bengaluru | Safina Bags Co."
        description="Leading B2B backpack manufacturers based in Bengaluru. Custom-branded corporate laptop bags, travel backpacks, and premium bulk orders."
        url="https://www.safinabags.com/"
      />
      <StudioDesk />
      <FactoryFeature />
      <DispatchGallery />
      <ReviewsPreview />
      <MobileNextStep 
        primaryText="Explore Our Products" 
        primaryTo="/manufacturing"
      />
    </div>
  );
}
