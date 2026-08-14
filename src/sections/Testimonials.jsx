import React from 'react';
import { Star } from 'lucide-react';

const TESTIMONIALS_DATA = [
  {
    quote: "The coaching team is unbelievable. They transformed my powerlifting form and custom-built a nutrition program that fits my busy consulting schedule. Hands down the best premium gym experience.",
    author: "Alexander Mercer",
    role: "Powerlifter & VC Partner",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150"
  },
  {
    quote: "I joined for the recovery facilities, but the personal training kept me hooked. The bio-impedance body scans keep me accountable and my coach Sarah is an absolute expert. Absolutely worth the investment.",
    author: "Elena Rostova",
    role: "Marathon Runner & Tech Exec",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150"
  },
  {
    quote: "Aura is in a league of its own. Hammer Strength equipment, pristine space, and a private locker system. It feels more like a private luxury club than a gym. Highly recommended.",
    author: "Marcus Brody",
    role: "Aesthetic Bodybuilder",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150"
  },
  {
    quote: "Stunning environment, luxury steam rooms, and the protein bar makes the post-workout recovery so easy. The custom routines provided by coach Damon are top-tier and highly scientific.",
    author: "Jessica Chen",
    role: "CrossFit Athlete",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150"
  }
];

export default function Testimonials() {
  // Double the testimonials array to make the infinite loop seamless
  const duplicatedTestimonials = [...TESTIMONIALS_DATA, ...TESTIMONIALS_DATA];

  return (
    <section className="relative py-32 bg-bg-dark overflow-hidden">
      {/* Background Lights */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-brand/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-brand/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
        <span className="text-xs font-bold text-brand uppercase tracking-widest">
          Testimonials
        </span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-4 tracking-tight">
          TRUSTED BY <span className="text-gradient-brand">CHAMPIONS</span>
        </h2>
      </div>

      {/* Infinite Horizontal Marquee Container */}
      <div className="relative w-full overflow-hidden py-4 select-none">
        
        {/* Left & Right Blur Masks to soften the edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-bg-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-bg-dark to-transparent z-10 pointer-events-none" />

        {/* Marquee Row */}
        <div className="animate-marquee flex gap-8 hover:[animation-play-state:paused] duration-300">
          {duplicatedTestimonials.map((item, idx) => (
            <div
              key={`${item.author}-${idx}`}
              className="w-[350px] md:w-[450px] flex-shrink-0 glass-panel rounded-3xl p-8 border border-white/5 flex flex-col justify-between hover:border-brand/35 transition-all duration-300"
            >
              <div>
                {/* Rating */}
                <div className="flex gap-1 mb-6 text-brand">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" className="border-none" />
                  ))}
                </div>
                {/* Quote */}
                <p className="text-white/70 text-sm md:text-base leading-relaxed font-light italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Meta */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/5">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-12 h-12 rounded-full border border-white/10 object-cover"
                  loading="lazy"
                />
                <div className="text-left">
                  <h4 className="font-bold text-white text-sm">{item.author}</h4>
                  <p className="text-white/40 text-xs mt-0.5">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
