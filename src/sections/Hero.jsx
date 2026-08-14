import React from 'react';
import { useDispatch } from 'react-redux';
import { setJoinModalOpen } from '../store/gymSlice';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';
import GymScene from '../components/GymScene';

export default function Hero() {
  const dispatch = useDispatch();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0, filter: 'blur(10px)' },
    visible: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const imageVariants = {
    hidden: { scale: 1.1, opacity: 0, filter: 'blur(20px)' },
    visible: {
      scale: 1,
      opacity: 0.85,
      filter: 'blur(0px)',
      transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const handleBookTrial = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Blurry Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center filter blur-[6px] opacity-15 -z-20 pointer-events-none"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200")'
        }}
      />

      {/* 3D Canvas Background */}
      <GymScene />

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Side: Staggered Typography */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center text-left lg:pr-6"
        >
          {/* Accent Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-brand animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-white/50">
              THE ULTIMATE FITNESS EXPERIENCE
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            variants={itemVariants} 
            className="font-display text-4xl md:text-5xl lg:text-[4.5rem] leading-[1.1] font-extrabold tracking-tight mb-6"
          >
            BECOME THE <br />
            <span className="text-gradient-brand">STRONGEST</span> <br />
            VERSION OF YOURSELF
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            variants={itemVariants} 
            className="text-white/60 text-base md:text-lg max-w-xl font-light leading-relaxed mb-10"
          >
            Elite coaching, state-of-the-art premium equipment, personalized training programs, and luxury nutrition guidance. Your legacy starts here.
          </motion.p>

          {/* Call to Actions */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-5 items-stretch sm:items-center">
            <button
              onClick={() => dispatch(setJoinModalOpen({ open: true, plan: 'monthly' }))}
              className="px-8 py-4 bg-brand text-bg-dark rounded-full font-bold text-base hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-brand/10 text-center"
            >
              Join Aura Fit Now
            </button>
            <button
              onClick={handleBookTrial}
              className="px-8 py-4 border border-white/10 hover:border-brand/40 bg-white/5 hover:bg-white/10 text-white rounded-full font-bold text-base flex items-center justify-center gap-2 transition-all duration-300 text-center"
            >
              <Play size={18} fill="currentColor" className="text-brand border-none" />
              Book Free Trial
            </button>
          </motion.div>

          {/* Mini Highlights */}
          <motion.div 
            variants={itemVariants} 
            className="grid grid-cols-3 gap-6 border-t border-white/5 mt-16 pt-8 max-w-lg"
          >
            <div>
              <p className="font-display text-3xl font-bold text-white">100+</p>
              <p className="text-white/40 text-xs tracking-wider uppercase mt-1">Elite Coaches</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-white">25k+</p>
              <p className="text-white/40 text-xs tracking-wider uppercase mt-1">Sq. Ft Facility</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-white">24/7</p>
              <p className="text-white/40 text-xs tracking-wider uppercase mt-1">Gym Access</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Backlit Athlete Model */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { delay: 1.2 } }
          }}
          className="lg:col-span-5 relative flex items-center justify-end pointer-events-none select-none mt-12 lg:mt-0 justify-self-end ml-auto"
        >
          {/* Back Glowing Halo */}
          <div className="absolute w-[350px] h-[350px] rounded-full bg-brand/15 filter blur-3xl -z-10 animate-pulse" />
          
          {/* High-quality back-lit athlete model image container */}
          <motion.div
            variants={imageVariants}
            className="relative w-[280px] sm:w-[350px] h-[400px] sm:h-[500px] overflow-hidden rounded-3xl border border-white/5 bg-cover bg-center shadow-2xl"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1200")',
              backgroundBlendMode: 'luminosity',
            }}
          >
            {/* Linear Overlay blending bottom with background dark */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent opacity-95" />
            <div className="absolute inset-0 bg-gradient-to-r from-bg-dark/40 via-transparent to-bg-dark/40" />
            
            {/* Soft Ambient Text overlay inside card */}
            <div className="absolute bottom-6 left-6 right-6 text-left">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">
                AURA ATHLETE
              </span>
              <p className="text-lg font-display font-semibold text-white mt-1">
                "Define your limits, then shatter them."
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
