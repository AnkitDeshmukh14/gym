import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Flame, Zap } from 'lucide-react';

function TiltCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    // Position of mouse relative to card top-left
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Normalized coords (-0.5 to 0.5)
    const x = (mouseX / width) - 0.5;
    const y = (mouseY / height) - 0.5;
    
    // Rotate multipliers: tilt up to 10 degrees
    const tiltX = -y * 12;
    const tiltY = x * 12;
    
    setRotate({ x: tiltX, y: tiltY });
    setGlowPos({ x: mouseX, y: mouseY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative glass-panel rounded-3xl p-8 overflow-hidden transition-all duration-300 ${className}`}
      style={{
        transform: isHovered 
          ? `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.02, 1.02, 1.02)` 
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transition: isHovered ? 'none' : 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1), border-color 0.3s ease',
      }}
    >
      {/* Glow effect tracking cursor */}
      {isHovered && (
        <div
          className="absolute rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 bg-brand/10 blur-[80px] w-64 h-64 z-0"
          style={{
            left: glowPos.x,
            top: glowPos.y,
          }}
        />
      )}
      
      {/* Content wrapper to force relative layout above glow */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

const CARDS_DATA = [
  {
    icon: <Award className="w-8 h-8 text-brand" />,
    title: 'Elite Certified Trainers',
    description: 'Work with certified bodybuilders, Olympic athletes, and custom nutritionists designed to push your limits.',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-brand" />,
    title: 'Premium Quality Gear',
    description: 'Equipped with top-tier Hammer Strength, Eleiko, and Life Fitness equipment for optimal biomechanics.',
  },
  {
    icon: <Flame className="w-8 h-8 text-brand" />,
    title: 'Bespoke Nutrition Programs',
    description: 'Complete personalized macronutrient profiling, biometric tracking, and weekly progress adjustments.',
  },
  {
    icon: <Zap className="w-8 h-8 text-brand" />,
    title: 'Luxury Private Club',
    description: 'Experience recovery lounges, steam rooms, private lockers, and a fully stocked custom protein bar.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-32 bg-bg-dark overflow-hidden">
      {/* Accent backdrop glows */}
      <div className="absolute top-1/4 -left-64 w-[500px] h-[500px] bg-brand/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-64 w-[500px] h-[500px] bg-brand/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold text-brand uppercase tracking-widest"
          >
            Why Choose Aura Fit
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-4 mb-6 leading-tight"
          >
            WE CRUSH THE ORDINARY.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg font-light leading-relaxed"
          >
            We are not just a gym; we are a high-performance sanctuary engineered for those who demand the finest results, environment, and equipment.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CARDS_DATA.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <TiltCard className="border border-white/5 hover:border-white/10 group h-full">
                <div className="mb-6 w-14 h-14 bg-white/5 group-hover:bg-brand/10 border border-white/10 group-hover:border-brand/35 rounded-2xl flex items-center justify-center transition-colors duration-300">
                  {card.icon}
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-4 group-hover:text-brand transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="text-white/50 leading-relaxed font-light">
                  {card.description}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
