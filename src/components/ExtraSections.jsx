import React from 'react';
import { m as motion } from 'framer-motion';
import { easeOut, mobileSafeTween, viewportOnce, viewportOnceDeep } from '../utils/motion';

export default function ExtraSections() {
  const industries = [
    { icon: 'computer', title: 'IT & Startups', desc: 'Onboarding Kits' },
    { icon: 'school', title: 'Education', desc: 'Institutions' },
    { icon: 'redeem', title: 'Gifting', desc: 'Corporate Events' },
    { icon: 'flight_takeoff', title: 'Travel Tourism', desc: 'Retail Brands' },
    { icon: 'local_shipping', title: 'Distributors', desc: 'Wholesale Partners' },
    { icon: 'account_balance', title: 'Govt & PSU', desc: 'Tender Manufacturing' },
  ];

  return (
    <>
      <section className="max-w-screen-2xl mx-auto py-12 md:py-16 px-6 md:px-12 bg-surface-container-lowest dark:bg-[#111916]" id="industries">
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={mobileSafeTween}
          className="max-w-3xl mb-10 md:mb-12"
        >
          <span className="block text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase font-body text-on-surface-variant dark:text-[#8a9589] mb-4">Client Segments</span>
          <h2 className="text-4xl md:text-5xl font-headline text-[#1a2a22] dark:text-white leading-tight mb-6">Industries We Serve</h2>
          <p className="text-base md:text-lg font-body text-[#454e47] dark:text-[#8a9589] leading-relaxed">
            Whether you need staff laptop bags or private-label retail collections, we have the specific capability.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {industries.map((ind, idx) => (
             <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnceDeep}
              transition={{ duration: 0.35, ease: easeOut, delay: idx * 0.04 }}
              className="p-6 bg-surface-container-low dark:bg-[#172019] rounded-xl border border-outline-variant/30 dark:border-white/10 flex flex-col items-center text-center transform-gpu"
            >
              <span className="material-symbols-outlined text-3xl text-primary dark:text-[#c5d5bf] mb-3">{ind.icon}</span>
              <span className="text-sm font-bold font-body text-[#1a2a22] dark:text-white">{ind.title}</span>
              <span className="text-[10px] text-[#454e47] dark:text-[#8a9589] mt-2">{ind.desc}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
