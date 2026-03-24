'use client';

import { motion } from 'motion/react';

const steps = [
  {
    number: '01',
    title: 'Discovery & Strategy',
    description: 'We dive deep into your business, understanding your goals, audience, and market to craft a tailored digital strategy.',
  },
  {
    number: '02',
    title: 'UX/UI Design',
    description: 'Creating wireframes and high-fidelity prototypes that prioritize user experience while stunning visually.',
  },
  {
    number: '03',
    title: 'Development',
    description: 'Bringing designs to life with clean, scalable code and modern frameworks, ensuring optimal performance.',
  },
  {
    number: '04',
    title: 'Testing & Launch',
    description: 'Rigorous QA testing across devices before a seamless deployment to production.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-32 relative bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-space font-bold mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] to-[#00B8A9]">Process.</span>
          </h2>
          <p className="text-[#CCCCCC] text-lg font-light">
            A proven methodology designed to deliver exceptional results consistently, from initial concept to final launch.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-white/10" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative flex flex-col items-center lg:items-start text-center lg:text-left"
              >
                <div className="w-24 h-24 rounded-full bg-[#111] border border-white/10 flex items-center justify-center mb-8 relative z-10 group hover:border-[#00F5D4] transition-colors duration-300">
                  <span className="text-3xl font-space font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] to-[#00B8A9]">
                    {step.number}
                  </span>
                  {/* Glow effect */}
                  <div className="absolute inset-0 rounded-full bg-[#00F5D4]/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <h3 className="text-xl font-space font-semibold text-white mb-4">{step.title}</h3>
                <p className="text-[#888888] text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
