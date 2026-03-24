'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Aura Finance',
    category: 'Fintech / Web Design',
    image: 'https://picsum.photos/seed/fintech/800/600',
  },
  {
    title: 'Nova Architecture',
    category: 'Portfolio / Webflow',
    image: 'https://picsum.photos/seed/architecture/800/600',
  },
  {
    title: 'Vibe E-Commerce',
    category: 'Retail / Full Stack',
    image: 'https://picsum.photos/seed/ecommerce/800/600',
  },
  {
    title: 'Nexus AI',
    category: 'SaaS / UI/UX',
    image: 'https://picsum.photos/seed/saas/800/600',
  },
  {
    title: 'Oasis Wellness',
    category: 'Health / Branding',
    image: 'https://picsum.photos/seed/wellness/800/600',
  },
  {
    title: 'Quantum Logistics',
    category: 'Enterprise / Web App',
    image: 'https://picsum.photos/seed/logistics/800/600',
  },
];

export default function Portfolio() {
  return (
    <section id="work" className="py-32 relative bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-space font-bold"
          >
            Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] to-[#00B8A9]">Work.</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Link href="#work" className="group flex items-center gap-2 text-[#CCCCCC] hover:text-[#00F5D4] transition-colors">
              View all projects
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index % 2 === 0 ? 0 : 0.2 }}
              className={`group relative rounded-2xl overflow-hidden bg-[#111] ${index % 2 !== 0 ? 'md:mt-16' : ''}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                
                {/* Hover Overlay Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-[#00F5D4] text-sm font-medium tracking-wider uppercase mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {project.category}
                  </p>
                  <h3 className="text-3xl font-space font-bold text-white mb-4">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                    <span className="text-sm font-medium">View Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
