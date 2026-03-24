'use client';

import { motion } from 'motion/react';
import { ArrowRight, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-7xl font-space font-bold leading-tight mb-6">
              Ready to create something <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] to-[#00B8A9]">extraordinary?</span>
            </h2>
            <p className="text-[#CCCCCC] text-lg font-light mb-12 max-w-md">
              Let's discuss your project. We're currently accepting new clients for Q3 2026.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-[#CCCCCC]">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-[#00F5D4]">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-[#888888]">Email Us</p>
                  <a href="mailto:hello@luminastudio.com" className="text-lg hover:text-[#00F5D4] transition-colors">hello@luminastudio.com</a>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[#CCCCCC]">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-[#00F5D4]">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-[#888888]">Visit Us</p>
                  <p className="text-lg">100 Innovation Drive, San Francisco, CA</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#111] p-8 md:p-12 rounded-3xl border border-white/5"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm text-[#888888]">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00F5D4] transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm text-[#888888]">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00F5D4] transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="service" className="text-sm text-[#888888]">Service of Interest</label>
                <select
                  id="service"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00F5D4] transition-colors appearance-none"
                >
                  <option value="" className="bg-[#111]">Select a service...</option>
                  <option value="web-design" className="bg-[#111]">Web Design</option>
                  <option value="web-dev" className="bg-[#111]">Web Development</option>
                  <option value="branding" className="bg-[#111]">Brand Identity</option>
                  <option value="other" className="bg-[#111]">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm text-[#888888]">Project Details</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00F5D4] transition-colors resize-none"
                  placeholder="Tell us about your project goals..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#00F5D4] to-[#00B8A9] text-black font-semibold text-lg overflow-hidden transition-transform hover:scale-[1.02]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Send Message
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
