import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Shield, Activity, Sparkles, Heart, Compass, ArrowRight } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setJoinModalOpen } from '../store/gymSlice';

const PROGRAMS_DATA = [
  {
    title: 'Strength Training',
    description: 'Build power, skeletal density, and pure muscle mass through functional barbell and compound training.',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600',
    icon: <Dumbbell className="w-6 h-6 text-brand" />,
    stats: 'Powerlifting • Free Weights',
  },
  {
    title: 'CrossFit',
    description: 'High-intensity metabolic conditioning, gymnastics, and Olympic weightlifting designed for all-round fitness.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600',
    icon: <Shield className="w-6 h-6 text-brand" />,
    stats: 'Metcon • Gymnastics',
  },
  {
    title: 'Cardio',
    description: 'Optimize your cardiovascular efficiency, VO2 max, and stamina with modern HIIT sprints and rowing programs.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600',
    icon: <Activity className="w-6 h-6 text-brand" />,
    stats: 'VO2 Max • HIIT Cycles',
  },
  {
    title: 'Bodybuilding',
    description: 'Targeted hypertrophy, muscle isolation, and aesthetic framing backed by scientific recovery metrics.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600',
    icon: <Sparkles className="w-6 h-6 text-brand" />,
    stats: 'Hypertrophy • Isolation',
  },
  {
    title: 'Weight Loss',
    description: 'Strategic fat loss programs focusing on sustainable calorie burn, high metabolic rate, and muscle retention.',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=600',
    icon: <Heart className="w-6 h-6 text-brand" />,
    stats: 'Fat Loss • Metabolic Rate',
  },
  {
    title: 'Personal Coaching',
    description: 'One-on-one custom sessions with elite coaches including direct biometrics tracking and nutrition audits.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600',
    icon: <Compass className="w-6 h-6 text-brand" />,
    stats: '1-on-1 • Biometrics',
  },
];

export default function Programs() {
  const dispatch = useDispatch();

  return (
    <section id="programs" className="relative py-32 bg-bg-dark overflow-hidden">
      {/* Background Lights */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <span className="text-xs font-bold text-brand uppercase tracking-widest">
              Our Core Disciplines
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-4 tracking-tight">
              CHOOSE YOUR <br />
              <span className="text-gradient-brand">BATTLEGROUND</span>
            </h2>
          </div>
          <p className="text-white/50 text-lg font-light max-w-md leading-relaxed">
            Select one of our premier programs engineered by industry leading physiologists to target your specific development pathways.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROGRAMS_DATA.map((prog, index) => (
            <motion.div
              key={prog.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -15,
                transition: { duration: 0.3, ease: 'easeOut' }
              }}
              onClick={() => dispatch(setJoinModalOpen({ open: true, plan: 'monthly' }))}
              className="group relative h-[420px] rounded-3xl overflow-hidden cursor-pointer border border-white/5 shadow-xl hover:shadow-brand/5 transition-all duration-300"
            >
              {/* Background Image with Blend Modes */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                style={{ 
                  backgroundImage: `url(${prog.image})`,
                }}
              />
              {/* Grayscale overlay & darkness */}
              <div className="absolute inset-0 bg-neutral-950/80 group-hover:bg-neutral-950/65 transition-colors duration-500" />
              {/* Cyber lime accent glow gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/40 to-transparent opacity-90" />
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-brand/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Card Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                {/* Top Section */}
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl group-hover:border-brand/40 group-hover:bg-brand/15 transition-all duration-300">
                    {prog.icon}
                  </div>
                  <span className="text-[10px] font-bold text-white/40 group-hover:text-brand tracking-widest uppercase transition-colors duration-300">
                    {prog.stats}
                  </span>
                </div>

                {/* Bottom Section */}
                <div>
                  <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-brand transition-colors duration-300">
                    {prog.title}
                  </h3>
                  
                  {/* Expandable description wrapper */}
                  <p className="text-white/60 text-sm font-light leading-relaxed mb-6 group-hover:text-white/90 transition-colors duration-300">
                    {prog.description}
                  </p>

                  <div className="inline-flex items-center gap-2 text-sm font-bold text-white group-hover:text-brand transition-colors duration-300">
                    <span>Explore Training</span>
                    <ArrowRight size={16} className="transform group-hover:translate-x-1.5 transition-transform duration-300" />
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
