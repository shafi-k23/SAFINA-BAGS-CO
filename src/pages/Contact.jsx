import React from 'react';
import useSEO from '../hooks/useSEO';
import ContactFAQ from '../components/ContactFAQ';
import FullReviewSystem from '../components/FullReviewSystem';

import MobileNextStep from '../components/MobileNextStep';

export default function Contact() {
  useSEO({
    title: "Contact & Quotes | Safina Bags Co.",
    description: "Request a custom bulk order quote from Safina Bags. Read client reviews, check FAQs, and get in touch with our Bengaluru manufacturing team.",
    path: "/contact"
  });

  return (
    <div className="contact-page pt-20">
      <ContactFAQ />
      <FullReviewSystem />
      <MobileNextStep 
        primaryText="Explore Our Products" 
        primaryTo="/manufacturing"
      />
    </div>
  );
}
