import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Linkedin, Award } from 'lucide-react';

const TRAINERS_DATA = [
  {
    name: 'Marcus Vance',
    role: 'Aesthetics & Bodybuilding',
    image: 'https://images.unsplash.com/photo-1605296867304-46d5465a25f1?q=80&w=600',
    badge: 'IFBB PRO ELITE',
    experience: '12 Yrs Exp',
    socials: { instagram: '#', twitter: '#', linkedin: '#' },
  },
  {
    name: 'Sarah Sterling',
    role: 'Strength & Conditioning',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600',
    badge: 'OLYMPIC GOLD COACH',
    experience: '9 Yrs Exp',
    socials: { instagram: '#', twitter: '#', linkedin: '#' },
  },
  {
    name: 'Damon Cross',
    role: 'Functional CrossFit Lead',
    image: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?q=80&w=600',
    badge: 'CROSSFIT LEVEL 4',
    experience: '10 Yrs Exp',
    socials: { instagram: '#', twitter: '#', linkedin: '#' },
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="relative py-32 bg-bg-dark overflow-hidden">
      {/* Background Lights */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-brand/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-brand/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold text-brand uppercase tracking-widest">
            Aura Masters
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-4 mb-6 tracking-tight">
            MEET THE <span className="text-gradient-brand">ARCHITECTS</span>
          </h2>
          <p className="text-white/50 text-lg font-light leading-relaxed">
            Our trainers are world champions, competitive athletes, and highly certified coaches dedicated to personalizing your path to success.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {TRAINERS_DATA.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="group relative h-[500px] rounded-[2.5rem] overflow-hidden border border-white/5 bg-bg-card shadow-2xl hover:border-white/10"
            >
              {/* Profile Image with subtle scaling on hover */}
              <div 
                className="absolute inset-0 bg-cover bg-center grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-90 transition-all duration-700 ease-out group-hover:scale-105"
                style={{ backgroundImage: `url(${trainer.image})` }}
              />

              {/* Linear Gradients overlaying the image */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/10 to-transparent opacity-95 group-hover:from-bg-dark/95 group-hover:via-bg-dark/50 transition-all duration-500" />
              
              {/* Badges on Card Corners */}
              <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
                <span className="px-4 py-1.5 bg-black/75 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold tracking-widest rounded-full flex items-center gap-1.5 uppercase">
                  <Award size={12} className="text-brand" />
                  {trainer.badge}
                </span>
              </div>
              <div className="absolute top-6 right-6 z-10">
                <span className="px-3.5 py-1.5 bg-brand text-bg-dark text-[10px] font-bold tracking-wider rounded-full uppercase">
                  {trainer.experience}
                </span>
              </div>

              {/* Slide-Up Content Panel */}
              <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end transition-all duration-500 translate-y-6 group-hover:translate-y-0">
                
                {/* Trainer Meta */}
                <h3 className="text-3xl font-display font-bold text-white group-hover:text-brand transition-colors duration-300">
                  {trainer.name}
                </h3>
                <p className="text-white/60 text-sm font-light mt-1 mb-4">
                  {trainer.role}
                </p>

                {/* Divider */}
                <div className="h-[1px] bg-white/5 group-hover:bg-white/15 transition-colors duration-500 mb-6" />

                {/* Animated Social Links & Details */}
                <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  
                  {/* Social Buttons */}
                  <div className="flex items-center gap-3">
                    <a 
                      href={trainer.socials.instagram} 
                      className="p-2.5 bg-white/5 hover:bg-brand hover:text-bg-dark text-white rounded-full border border-white/10 hover:border-brand transition-all duration-300"
                    >
                      <Instagram size={16} />
                    </a>
                    <a 
                      href={trainer.socials.twitter} 
                      className="p-2.5 bg-white/5 hover:bg-brand hover:text-bg-dark text-white rounded-full border border-white/10 hover:border-brand transition-all duration-300"
                    >
                      <Twitter size={16} />
                    </a>
                    <a 
                      href={trainer.socials.linkedin} 
                      className="p-2.5 bg-white/5 hover:bg-brand hover:text-bg-dark text-white rounded-full border border-white/10 hover:border-brand transition-all duration-300"
                    >
                      <Linkedin size={16} />
                    </a>
                  </div>

                  {/* Profile CTA */}
                  <button className="text-xs font-bold text-brand hover:text-white uppercase tracking-widest transition-colors duration-300">
                    View Dossier →
                  </button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
