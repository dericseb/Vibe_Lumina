'use client';

import { motion } from 'motion/react';
import { Layout, Code2, Sparkles, MonitorSmartphone, PenTool, LineChart } from 'lucide-react';

const services = [
  {
    icon: <Layout className="w-6 h-6" />,
    title: 'Web Design',
    description: 'Bespoke, award-winning website designs that capture your brand essence and engage your audience.',
  },
  {
    icon: <Code2 className="w-6 h-6" />,
    title: 'Web Development',
    description: 'Robust, scalable, and high-performance web applications built with modern tech stacks.',
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: 'Brand Identity',
    description: 'Cohesive visual identities that differentiate you in the market and build lasting recognition.',
  },
  {
    icon: <MonitorSmartphone className="w-6 h-6" />,
    title: 'Webflow Development',
    description: 'Pixel-perfect, animated Webflow sites developed for marketing teams to move fast.',
  },
  {
    icon: <PenTool className="w-6 h-6" />,
    title: 'UI/UX Design',
    description: 'Intuitive user experiences and interfaces designed to maximize conversion and satisfaction.',
  },
  {
    icon: <LineChart className="w-6 h-6" />,
    title: 'Digital Strategy',
    description: 'Data-driven roadmaps to ensure your digital products align perfectly with business goals.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 relative bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-space font-bold mb-6"
            >
              Expertise that drives <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] to-[#00B8A9]">results.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[#CCCCCC] text-lg font-light"
            >
              We combine strategic thinking with exceptional design and cutting-edge technology to deliver digital products that stand out.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-8 rounded-2xl bg-[#111111] border border-white/5 hover:border-[#00F5D4]/30 transition-colors duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00F5D4]/0 to-[#00B8A9]/0 group-hover:from-[#00F5D4]/5 group-hover:to-[#00B8A9]/5 transition-colors duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center text-[#00F5D4] mb-6 group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="text-xl font-space font-semibold mb-3 text-white group-hover:text-[#00F5D4] transition-colors">{service.title}</h3>
                <p className="text-[#888888] leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
