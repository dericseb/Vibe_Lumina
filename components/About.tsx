'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const team = [
  {
    name: 'Elena Rostova',
    role: 'Founder & Creative Director',
    image: 'https://picsum.photos/seed/elena/400/500',
  },
  {
    name: 'Marcus Chen',
    role: 'Lead Developer',
    image: 'https://picsum.photos/seed/marcus/400/500',
  },
  {
    name: 'Sarah Jenkins',
    role: 'Head of Product Design',
    image: 'https://picsum.photos/seed/sarah/400/500',
  },
  {
    name: 'David Okafor',
    role: 'Digital Strategist',
    image: 'https://picsum.photos/seed/david/400/500',
  },
];

export default function About() {
  return (
    <section id="about" className="py-32 relative bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-space font-bold mb-8">
              We are a collective of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] to-[#00B8A9]">creators & engineers.</span>
            </h2>
            <div className="space-y-6 text-[#CCCCCC] text-lg font-light leading-relaxed">
              <p>
                Founded in 2020, LUMINA Studio was born from a desire to bridge the gap between stunning aesthetics and flawless engineering. We don't just build websites; we craft digital ecosystems that elevate brands.
              </p>
              <p>
                Our approach is rooted in collaboration, transparency, and an unrelenting pursuit of excellence. We partner with ambitious companies to transform their digital presence and drive measurable growth.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <div className="text-4xl font-space font-bold text-white mb-2">40+</div>
                <div className="text-sm text-[#888888] uppercase tracking-wider">Projects Delivered</div>
              </div>
              <div>
                <div className="text-4xl font-space font-bold text-white mb-2">12</div>
                <div className="text-sm text-[#888888] uppercase tracking-wider">Industry Awards</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square rounded-3xl overflow-hidden"
          >
            <Image
              src="https://picsum.photos/seed/studio/800/800"
              alt="Lumina Studio Office"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[#00F5D4]/10 mix-blend-overlay" />
          </motion.div>
        </div>

        {/* Team Section */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-space font-bold mb-12"
          >
            Meet the Team
          </motion.h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-[#00F5D4]/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h4 className="text-xl font-space font-semibold text-white group-hover:text-[#00F5D4] transition-colors">{member.name}</h4>
                <p className="text-[#888888] text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
