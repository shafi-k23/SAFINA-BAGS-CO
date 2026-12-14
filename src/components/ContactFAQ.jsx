import { EnquiryMast, briefQuantity, briefMessage } from './directory';
import React, { useState, useEffect } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import { mobileSafeTween, viewportOnce } from '../utils/motion';

export default function ContactFAQ() {
  const [failed, setFailed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  // Auto-close modal after 10 seconds
  useEffect(() => {
    if (showSuccessModal) {
      const timer = setTimeout(() => {
        setShowSuccessModal(false);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [showSuccessModal]);

  // Anti-spam cooldown timer
  useEffect(() => {
    if (cooldownSeconds > 0) {
      const timer = setTimeout(() => setCooldownSeconds(cooldownSeconds - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldownSeconds]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFailed(false);
    setIsSubmitting(true);
    const formData = new FormData(e.target);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setShowSuccessModal(true);
        setCooldownSeconds(60);
        e.target.reset();
      } else setFailed(true);
    } catch (error) {
      setFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const qas = [
    {
      q: "What is the minimum order quantity (MOQ)?",
      a: "The minimum is 100 bags per colour for SB-01 to SB-19 and 200 per colour for SB-20 to SB-22.",
    },
    {
      q: "Do you offer sampling before bulk orders?",
      a: "Yes. Once the digital mockups and pricing are approved, we create a physical prototype with your exact branding for final sign-off. This sample process takes approximately 5-7 business days."
    },
    {
      q: "Can you accommodate custom designs and specific brand colors?",
      a: "Absolutely. We manage custom branding requests including specific Pantone color matching, 3D rubber logo tags, custom zipper pullers, and full-color sublimation printing. Our design team ensures your precise brand guidelines are met."
    },
    {
      q: "What are your manufacturing timelines?",
      a: "Standard production cycles range from 2 to 3 weeks depending on order volume and the complexity of the design. We also provide expedited manufacturing schedules for urgent corporate events or onboarding launch deadlines."
    },
    {
      q: "Do you supply outside of Bengaluru?",
      a: "Yes, while our manufacturing unit is rooted in Bengaluru, we secure pan-India delivery through trusted logistics partners, ensuring safe and timely deployment directly to your corporate offices or regional distribution centers."
    }
  ];

  return (
    <div className="enquiry-layout">

      <section className="px-6 md:px-12 pt-16 md:pt-24 pb-10 md:pb-12 bg-surface-container-low dark:bg-[#111916] border-t border-outline-variant/10 dark:border-white/5" id="contact">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <EnquiryMast />
            {/* Web3Forms Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportOnce}
              transition={{ ...mobileSafeTween, delay: 0.1 }}
              className="transform-gpu"
            >
              <form id="contactForm" onSubmit={handleFormSubmit} className="bg-surface-container-lowest dark:bg-[#172019] p-8 md:p-12 rounded-2xl shadow-sm border border-outline-variant/20 dark:border-white/10 relative">
                <input type="hidden" name="access_key" value="a539b4fa-79d2-406b-a019-96b5d74496b1" />
                <input type="hidden" name="subject" value="New B2B Website Inquiry" />
                <input type="hidden" name="from_name" value="Safina Web Portal" />
                <input type="checkbox" name="botcheck" className="hidden" style={{display: 'none'}} />

                <div className="grid grid-cols-1 gap-6 mb-8">
                  <div>
                    <label htmlFor="name" className="block mb-2 text-[10px] md:text-xs tracking-[0.2em] uppercase font-body text-on-surface-variant dark:text-[#b8c4b3] font-bold">Full Name *</label>
                    <input type="text" id="name" autoComplete="name" name="name" required className="w-full px-4 py-3 bg-[#faf8f4] dark:bg-[#0e1410] border border-outline-variant/40 dark:border-white/15 rounded-lg focus:outline-none focus:border-[#2c3e2d] dark:focus:border-[#c5d5bf] font-body text-sm text-[#1a2a22] dark:text-white transition-colors placeholder-[#8a9589] dark:placeholder-[#6b756b]" placeholder="Jane Doe" />
                  </div>

                  <div>
                    <label htmlFor="company" className="block mb-2 text-[10px] md:text-xs tracking-[0.2em] uppercase font-body text-on-surface-variant dark:text-[#b8c4b3] font-bold">Company / Organization *</label>
                    <input type="text" id="company" autoComplete="organization" name="company" required className="w-full px-4 py-3 bg-[#faf8f4] dark:bg-[#0e1410] border border-outline-variant/40 dark:border-white/15 rounded-lg focus:outline-none focus:border-[#2c3e2d] dark:focus:border-[#c5d5bf] font-body text-sm text-[#1a2a22] dark:text-white transition-colors placeholder-[#8a9589] dark:placeholder-[#6b756b]" placeholder="TechCorp Ltd" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block mb-2 text-[10px] md:text-xs tracking-[0.2em] uppercase font-body text-on-surface-variant dark:text-[#b8c4b3] font-bold">Email Address *</label>
                      <input type="email" id="email" autoComplete="email" name="email" required className="w-full px-4 py-3 bg-[#faf8f4] dark:bg-[#0e1410] border border-outline-variant/40 dark:border-white/15 rounded-lg focus:outline-none focus:border-[#2c3e2d] dark:focus:border-[#c5d5bf] font-body text-sm text-[#1a2a22] dark:text-white transition-colors placeholder-[#8a9589] dark:placeholder-[#6b756b]" placeholder="jane@company.com" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block mb-2 text-[10px] md:text-xs tracking-[0.2em] uppercase font-body text-on-surface-variant dark:text-[#b8c4b3] font-bold">Phone / WhatsApp *</label>
                      <input type="tel" id="phone" autoComplete="tel" name="phone" required className="w-full px-4 py-3 bg-[#faf8f4] dark:bg-[#0e1410] border border-outline-variant/40 dark:border-white/15 rounded-lg focus:outline-none focus:border-[#2c3e2d] dark:focus:border-[#c5d5bf] font-body text-sm text-[#1a2a22] dark:text-white transition-colors placeholder-[#8a9589] dark:placeholder-[#6b756b]" placeholder="+91 90000 00000" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quantity" className="block mb-2 text-[10px] md:text-xs tracking-[0.2em] uppercase font-body text-on-surface-variant dark:text-[#b8c4b3] font-bold">Estimated Quantity</label>
                    <select id="quantity" name="quantity" defaultValue={briefQuantity()} className="w-full px-4 py-3 bg-[#faf8f4] dark:bg-[#0e1410] border border-outline-variant/40 dark:border-white/15 rounded-lg focus:outline-none focus:border-[#2c3e2d] dark:focus:border-[#c5d5bf] font-body text-sm text-[#1a2a22] dark:text-white transition-colors">
                      <option value="" disabled>Select quantity range</option>
                      <option value="100-500">100 - 500 units</option>
                      <option value="500-1000">500 - 1,000 units</option>
                      <option value="1000+">1,000+ units</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block mb-2 text-[10px] md:text-xs tracking-[0.2em] uppercase font-body text-on-surface-variant dark:text-[#b8c4b3] font-bold">Message / Requirements</label>
                    <textarea id="message" name="message" defaultValue={briefMessage()} rows="4" className="w-full px-4 py-3 bg-[#faf8f4] dark:bg-[#0e1410] border border-outline-variant/40 dark:border-white/15 rounded-lg focus:outline-none focus:border-[#2c3e2d] dark:focus:border-[#c5d5bf] font-body text-sm resize-none text-[#1a2a22] dark:text-white transition-colors placeholder-[#8a9589] dark:placeholder-[#6b756b]" placeholder="Looking for corporate laptop bags with our company logo embroidered..."></textarea>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || cooldownSeconds > 0}
                  className="w-full px-8 py-4 text-[13px] font-bold tracking-[0.15em] uppercase text-white bg-[#1a2a22] dark:bg-[#c5d5bf] dark:text-[#172019] rounded-lg hover:bg-[#172019] dark:hover:bg-white transition-all duration-300 flex items-center justify-center space-x-3 group shadow-sm disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? "Submitting Inquiry..." : cooldownSeconds > 0 ? `Please wait (${cooldownSeconds}s)` : "Submit Inquiry"}</span>
                  {!isSubmitting && <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">east</span>}
                  {isSubmitting && <span className="material-symbols-outlined text-[18px] animate-spin">hourglass_empty</span>}
                </button>
                {failed && <p role="alert">Your enquiry could not be sent. Please retry or email safinabagsco@gmail.com.</p>}
              </form>
            </motion.div>
          </div>
        </div>
      </section>
      <section className="max-w-screen-xl mx-auto py-12 md:py-16 px-6 md:px-12 bg-surface dark:bg-[#0a0f0c]" id="faq">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={mobileSafeTween}
          className="text-center mb-10 md:mb-12 transform-gpu"
        >
          <span className="block text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase font-body text-on-surface-variant dark:text-[#8a9589] mb-4">Clear the Details</span>
          <h2 className="text-4xl md:text-5xl font-headline text-[#1a2a22] dark:text-white mb-6">Frequently Asked Questions</h2>
          <p className="text-base font-body text-[#454e47] dark:text-[#8a9589]">Clear answers on pricing, quality, production, and delivery.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ ...mobileSafeTween, delay: 0.1 }}
          className="space-y-4 max-w-3xl mx-auto transform-gpu"
        >
          {qas.map((item, idx) => (
            <details key={idx} className="group bg-surface-container-lowest dark:bg-[#111916] rounded-xl border border-outline-variant/20 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow">
              <summary className="flex justify-between items-center font-medium cursor-pointer list-none px-6 py-5 text-[#1a2a22] dark:text-white font-headline text-lg group-open:text-primary dark:group-open:text-[#c5d5bf] group-open:border-b group-open:border-outline-variant/10 dark:group-open:border-white/5 transition-colors">
                <h2>{item.q}</h2>
                <span className="transition group-open:rotate-180 text-primary dark:text-[#c5d5bf] material-symbols-outlined ml-4">expand_more</span>
              </summary>
              <div className="text-[#454e47] dark:text-[#8a9589] font-body text-sm px-6 py-5 leading-relaxed bg-[#faf8f4]/50 dark:bg-[#0a0f0c]/20 rounded-b-xl max-h-0 overflow-hidden group-open:max-h-96 transition-all duration-300 ease-in-out">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.4 }}
          className="text-center mt-12 transform-gpu"
        >
          <a href="#contact" className="inline-flex items-center space-x-2 text-sm font-bold tracking-widest uppercase text-primary dark:text-[#c5d5bf] hover:text-[#1a2a22] dark:hover:text-white transition-colors group p-2">
            <span>Still have questions? Talk to our team</span>
            <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1.5 transition-transform duration-300">east</span>
          </a>
        </motion.div>
      </section>


      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25, duration: 0.4 }}
              className="bg-white dark:bg-[#172019] p-8 md:p-10 rounded-3xl shadow-2xl max-w-md w-full border border-gray-200 dark:border-[#2a3530] text-center relative"
            >
              <div className="w-16 h-16 mx-auto bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-6">
                <motion.span
                  className="material-symbols-outlined text-3xl text-green-600 dark:text-green-400"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  check_circle
                </motion.span>
              </div>

              <h3 className="text-2xl font-headline text-[#1a2a22] dark:text-white mb-3">
                Inquiry Received
              </h3>

              <p className="text-sm md:text-base font-body text-[#454e47] dark:text-[#8a9589] leading-relaxed mb-8">
                Thank you for reaching out to Safina Bags Co. We have successfully received your requirements, and our coordination team will review your details and respond with a comprehensive breakdown within <strong className="text-[#1a2a22] dark:text-white">4 business hours</strong>.
              </p>

              {/* Progress bar for auto-close */}
              <motion.div
                className="h-1 bg-green-500/20 rounded-full mb-6 overflow-hidden"
              >
                <motion.div
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: 10, ease: "linear" }}
                  className="h-full bg-green-500 dark:bg-green-400"
                />
              </motion.div>

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="w-full px-6 py-3.5 text-[12px] font-bold tracking-[0.15em] uppercase text-white bg-[#1a2a22] dark:bg-[#c5d5bf] dark:text-[#172019] rounded-lg hover:bg-[#172019] dark:hover:bg-white transition-all duration-300"
                >
                  Close & Return
                </button>
                <p className="text-xs text-[#8a9589] dark:text-[#6b756b]">
                  Automatically closing in 10 seconds... (Fallback: click button above)
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
