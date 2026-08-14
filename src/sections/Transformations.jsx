import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Quote, ArrowLeftRight } from 'lucide-react';

export default function Transformations() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 - 100)
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    
    // Bounds clamping
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current) return;
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleStart = () => {
    isDragging.current = true;
  };

  useEffect(() => {
    const handleStop = () => {
      isDragging.current = false;
    };

    window.addEventListener('mouseup', handleStop);
    window.addEventListener('touchend', handleStop);

    return () => {
      window.removeEventListener('mouseup', handleStop);
      window.removeEventListener('touchend', handleStop);
    };
  }, []);

  return (
    <section id="transformations" className="relative py-32 bg-bg-dark overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-brand/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-brand/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold text-brand uppercase tracking-widest">
            Visual Proof
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-4 mb-6 tracking-tight">
            REAL LIFE <span className="text-gradient-brand">RESULTS</span>
          </h2>
          <p className="text-white/50 text-lg font-light leading-relaxed">
            Witness the physical shift of members who dedicated themselves to the Aura training systems. No tricks, just pure discipline.
          </p>
        </div>

        {/* Grid: Slider + Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Interactive Slider (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onMouseDown={handleStart}
              onTouchStart={handleStart}
              className="relative w-full max-w-[600px] h-[400px] md:h-[480px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl select-none cursor-ew-resize"
            >
              {/* Bottom Image (After - Full Color, Sharp) */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ 
                  backgroundImage: 'url("https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=800")' 
                }}
              />
              <div className="absolute bottom-5 right-5 px-4 py-1.5 bg-black/60 backdrop-blur-md border border-white/15 rounded-full text-[10px] font-bold tracking-wider text-brand uppercase z-10">
                After: 12 Weeks
              </div>

              {/* Top Image Wrapper (Before - Grayscale, Blurred/Low Light) */}
              <div 
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                {/* Before Image - sized matching parent container width */}
                <div 
                  className="absolute inset-y-0 left-0 w-[600px] h-[400px] md:h-[480px] bg-cover bg-center grayscale brightness-50 contrast-125 blur-[1.5px]"
                  style={{ 
                    backgroundImage: 'url("https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=800")',
                    width: containerRef.current ? containerRef.current.offsetWidth : '600px'
                  }}
                />
                <div className="absolute bottom-5 left-5 px-4 py-1.5 bg-black/60 backdrop-blur-md border border-white/15 rounded-full text-[10px] font-bold tracking-wider text-white/50 uppercase z-10">
                  Before
                </div>
              </div>

              {/* Draggable Divider Handle */}
              <div 
                className="absolute inset-y-0 w-1 bg-brand pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-bg-dark border-2 border-brand rounded-full flex items-center justify-center slider-handle pointer-events-auto">
                  <ArrowLeftRight size={18} className="text-brand" />
                </div>
              </div>
            </div>
            
            <p className="text-white/40 text-xs mt-4 uppercase tracking-widest flex items-center gap-2">
              <span>Drag the slider handle to compare transformation</span>
            </p>
          </div>

          {/* Right: Client Story (5 cols) */}
          <div className="lg:col-span-5 flex flex-col text-left">
            <div className="w-14 h-14 bg-brand/10 border border-brand/20 rounded-2xl flex items-center justify-center mb-8 text-brand">
              <Quote size={28} />
            </div>

            <h3 className="text-3xl font-display font-bold text-white mb-6">
              "Aura Fit completely rebuilt my relationship with bodybuilding."
            </h3>

            <p className="text-white/60 leading-relaxed font-light mb-8">
              "The structured training split combined with weekly biometrics scanning completely took the guesswork out of my cutting phase. In 12 weeks, I dropped 8% body fat while retaining my lean muscle mass. The equipment here is second to none."
            </p>

            {/* Author details */}
            <div className="flex items-center gap-4">
              <div 
                className="w-14 h-14 rounded-full bg-cover bg-center border border-white/10"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200")' }}
              />
              <div>
                <h4 className="font-bold text-white text-lg">Samantha Cruz</h4>
                <p className="text-brand text-xs font-semibold uppercase tracking-wider">Aura Member • Brand Consultant</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
