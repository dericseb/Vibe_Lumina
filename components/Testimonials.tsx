'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    quote: "LUMINA transformed our digital presence completely. Their attention to detail and understanding of our brand resulted in a website that exceeded all our expectations.",
    name: "Sarah Chen",
    role: "CMO, TechFlow",
    image: "https://picsum.photos/seed/sarahc/100/100"
  },
  {
    quote: "Working with this team was a breeze. They delivered a complex Webflow project ahead of schedule, and the animations are simply world-class.",
    name: "James Wilson",
    role: "Founder, Elevate",
    image: "https://picsum.photos/seed/jamesw/100/100"
  },
  {
    quote: "The strategic approach they took to our UX redesign increased our conversion rate by 40% in just two months. Absolutely phenomenal work.",
    name: "Amanda Torres",
    role: "Product Lead, Nexus",
    image: "https://picsum.photos/seed/amandat/100/100"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-32 relative bg-[#0A0A0A] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#00F5D4]/5 rounded-[100%] blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <Quote className="w-12 h-12 text-[#00F5D4]/40 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-space font-bold">Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] to-[#00B8A9]">Stories</span></h2>
        </div>

        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="text-center px-4 md:px-16"
            >
              <p className="text-xl md:text-3xl font-light text-white leading-relaxed mb-10">
                "{testimonials[currentIndex].quote}"
              </p>
              <div className="flex flex-col items-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#00F5D4]/30">
                  <Image
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-space font-semibold text-white">{testimonials[currentIndex].name}</h4>
                  <p className="text-[#00F5D4] text-sm">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#00F5D4] hover:text-black hover:border-transparent transition-all duration-300"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#00F5D4] hover:text-black hover:border-transparent transition-all duration-300"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
