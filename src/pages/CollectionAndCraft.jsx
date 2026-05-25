import React from 'react';
import SEO from '../components/SEO';
import CatalogueHighlight from '../components/CatalogueHighlight';
import Manufacturing from '../components/Manufacturing';
import MarqueeStats from '../components/MarqueeStats';
import WhyChoose from '../components/WhyChoose';
import ExtraSections from '../components/ExtraSections';

import MobileNextStep from '../components/MobileNextStep';

export default function CollectionAndCraft() {
  return (
    <div className="collection-page pt-24 md:pt-28">
      <SEO 
        title="Collection & Craft | Safina Bags Co."
        description="Explore our premium product collection and discover our 30+ years of expertise in high-quality B2B manufacturing."
        url="https://www.safinabags.com/manufacturing"
      />
      <div className="max-w-3xl mx-auto px-6 md:px-12 text-center mb-8 md:mb-12">
        <h1 className="text-2xl md:text-3xl font-headline text-on-surface dark:text-[#f0f5ee]">
          Our Collection & Manufacturing
        </h1>
        <p className="text-sm md:text-base text-on-surface-variant dark:text-[#8a9589] font-body mt-3">
          Explore our premium product lines and discover our 30+ years of B2B manufacturing expertise.
        </p>
      </div>

      <CatalogueHighlight />
      <MarqueeStats />
      <Manufacturing />
      <WhyChoose />
      <ExtraSections />
      <MobileNextStep 
        primaryText="Get a Custom Quote" 
        primaryTo="/contact"
        secondaryText="Back to Home"
        secondaryTo="/"
      />
    </div>
  );
}
