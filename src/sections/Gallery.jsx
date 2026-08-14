import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';

const IMAGES_DATA = [
  {
    src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=600',
    title: 'Solid Steel Dumbbell Vault',
    tag: 'EQUIPMENT',
    height: 'h-[300px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=600',
    title: 'Olympic Lifting Platform',
    tag: 'STRENGTH',
    height: 'h-[420px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=600',
    title: 'Metcon Conditioning Arena',
    tag: 'CROSSFIT',
    height: 'h-[340px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600',
    title: 'Mobility & Stretching Studio',
    tag: 'FLEXIBILITY',
    height: 'h-[380px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?q=80&w=600',
    title: 'Ergonomic Weight Stack',
    tag: 'MACHINES',
    height: 'h-[280px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=600',
    title: 'Cardio Row Deck',
    tag: 'VO2 MAX',
    height: 'h-[400px]',
  },
];

export default function Gallery() {
  return (
    <section className="relative py-32 bg-bg-dark overflow-hidden">
      {/* Accent glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand/5 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold text-brand uppercase tracking-widest">
            Aura Spaces
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-4 mb-6 tracking-tight">
            THE <span className="text-gradient-brand">SANCTUARY</span>
          </h2>
          <p className="text-white/50 text-lg font-light leading-relaxed">
            Take a visual tour inside our luxury facility. Every square foot is engineered for premium performance, focus, and recovery.
          </p>
        </div>

        {/* Pinterest Style Column Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {IMAGES_DATA.map((img, index) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="break-inside-avoid mb-6 group relative rounded-[2rem] overflow-hidden border border-white/5 bg-bg-card cursor-pointer shadow-xl"
            >
              {/* Image element with variable height */}
              <div 
                className={`w-full ${img.height} bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105`}
                style={{ backgroundImage: `url(${img.src})` }}
              />

              {/* Black and Glow Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

              {/* Reveal Meta */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-brand tracking-widest uppercase mb-1 block">
                      {img.tag}
                    </span>
                    <h4 className="text-lg font-bold text-white font-display leading-tight">
                      {img.title}
                    </h4>
                  </div>
                  <div className="p-2.5 bg-white/10 rounded-full border border-white/20 text-white">
                    <Maximize2 size={14} />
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
