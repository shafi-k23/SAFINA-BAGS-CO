import React from 'react';
import SEO from '../components/SEO';
import ContactFAQ from '../components/ContactFAQ';
import FullReviewSystem from '../components/FullReviewSystem';

import MobileNextStep from '../components/MobileNextStep';

export default function Contact() {
  return (
    <div className="contact-page pt-20">
      <SEO 
        title="Request a Bulk Backpack Quote | Safina Bags Co., Bengaluru"
        description="Request a custom bulk order quote from Safina Bags. Read client reviews, check FAQs, and get in touch with our Bengaluru manufacturing team."
        url="https://www.safinabags.com/contact"
      />
      <ContactFAQ />
      <FullReviewSystem />
      <MobileNextStep 
        primaryText="Explore Our Products" 
        primaryTo="/manufacturing"
      />
    </div>
  );
}
