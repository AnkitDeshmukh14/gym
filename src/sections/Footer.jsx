import React from 'react';
import { Dumbbell, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-bg-dark border-t border-white/5 pt-20 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Segment: Brand & Socials */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-16 border-b border-white/5">
          {/* Brand Logo */}
          <a 
            href="#home" 
            onClick={handleScrollToTop}
            className="flex items-center gap-2 font-display text-3xl font-extrabold tracking-wider text-white"
          >
            <Dumbbell className="text-brand w-9 h-9" />
            <span>AURA<span className="text-brand">FIT</span></span>
          </a>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a href="#" className="p-3 bg-white/5 border border-white/10 hover:border-brand/40 text-white/60 hover:text-brand rounded-full transition-all duration-300">
              <Instagram size={18} />
            </a>
            <a href="#" className="p-3 bg-white/5 border border-white/10 hover:border-brand/40 text-white/60 hover:text-brand rounded-full transition-all duration-300">
              <Twitter size={18} />
            </a>
            <a href="#" className="p-3 bg-white/5 border border-white/10 hover:border-brand/40 text-white/60 hover:text-brand rounded-full transition-all duration-300">
              <Facebook size={18} />
            </a>
            <a href="#" className="p-3 bg-white/5 border border-white/10 hover:border-brand/40 text-white/60 hover:text-brand rounded-full transition-all duration-300">
              <Youtube size={18} />
            </a>
          </div>
        </div>

        {/* Bottom Segment: Copyright & Terms */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 text-white/40 text-xs md:text-sm font-light">
          <p>© {currentYear} Aura Fit Club. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Membership Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
