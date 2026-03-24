import Link from 'next/link';
import { Twitter, Instagram, Linkedin, Dribbble } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="text-3xl font-space font-bold tracking-tighter inline-block mb-6">
              LUMINA<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] to-[#00B8A9]">.</span>
            </Link>
            <p className="text-[#888888] max-w-sm mb-8">
              Premium web design & development studio turning bold ideas into exceptional digital realities.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#CCCCCC] hover:bg-[#00F5D4] hover:text-black transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#CCCCCC] hover:bg-[#00F5D4] hover:text-black transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#CCCCCC] hover:bg-[#00F5D4] hover:text-black transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#CCCCCC] hover:bg-[#00F5D4] hover:text-black transition-colors">
                <Dribbble size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-space font-semibold mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><Link href="#services" className="text-[#888888] hover:text-[#00F5D4] transition-colors">Services</Link></li>
              <li><Link href="#work" className="text-[#888888] hover:text-[#00F5D4] transition-colors">Work</Link></li>
              <li><Link href="#about" className="text-[#888888] hover:text-[#00F5D4] transition-colors">About</Link></li>
              <li><Link href="#process" className="text-[#888888] hover:text-[#00F5D4] transition-colors">Process</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-space font-semibold mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-[#888888] hover:text-[#00F5D4] transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-[#888888] hover:text-[#00F5D4] transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="text-[#888888] hover:text-[#00F5D4] transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#888888] text-sm">
            © {new Date().getFullYear()} LUMINA Studio. All rights reserved.
          </p>
          <p className="text-[#888888] text-sm flex items-center gap-1">
            Designed with <span className="text-[#00F5D4]">♥</span> in San Francisco
          </p>
        </div>
      </div>
    </footer>
  );
}
