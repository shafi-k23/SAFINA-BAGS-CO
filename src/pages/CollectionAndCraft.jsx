import React from 'react';
import SEO from '../components/SEO';
import CatalogueHighlight from '../components/CatalogueHighlight';
import { FactoryIndex } from '../components/directory';
import { OrderTimeline, FactoryGallery, BrandingGuide } from '../components/interiors';
import MarqueeStats from '../components/MarqueeStats';
import WhyChoose from '../components/WhyChoose';
import ExtraSections from '../components/ExtraSections';

import MobileNextStep from '../components/MobileNextStep';
import { usePhone } from '../components/Phone';
import PhoneWorkshop from '../components/PhoneWorkshop';

export default function CollectionAndCraft() {
  const Workshop = usePhone() ? PhoneWorkshop : FactoryIndex;
  return (
    <div className="collection-page pt-24 md:pt-28">
      <SEO 
        title="Bulk Bag Manufacturing & Custom Branding | Safina Bags Co."
        description="Explore our premium product collection and discover our 30+ years of expertise in high-quality B2B manufacturing."
        url="https://www.safinabags.com/manufacturing"
      />
      <Workshop
        process={<OrderTimeline />}
        films={<FactoryGallery />}
        finishes={<BrandingGuide />}
        details={<><WhyChoose /><ExtraSections /><MarqueeStats /><CatalogueHighlight /></>}
      />
      <MobileNextStep 
        primaryText="Get a Custom Quote" 
        primaryTo="/contact"
        secondaryText="Back to Home"
        secondaryTo="/"
      />
    </div>
  );
}
