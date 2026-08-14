import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

function Counter({ value, suffix = '', duration = 1.5 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = parseFloat(value);
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const frameRate = 1000 / 60; // 60fps
    const totalFrames = Math.round(totalMiliseconds / frameRate);
    let currentFrame = 0;

    const counter = setInterval(() => {
      currentFrame++;
      const progress = currentFrame / totalFrames;
      // Ease out quad
      const easeProgress = progress * (2 - progress);
      const currentVal = start + (end - start) * easeProgress;

      if (value.toString().includes('.')) {
        setCount(parseFloat(currentVal.toFixed(1)));
      } else {
        setCount(Math.floor(currentVal));
      }

      if (currentFrame >= totalFrames) {
        clearInterval(counter);
        setCount(value);
      }
    }, frameRate);

    return () => clearInterval(counter);
  }, [hasStarted, value, duration]);

  return (
    <span ref={elementRef} className="font-display">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const STATS_DATA = [
  { value: '5000', suffix: '+', label: 'Active Members' },
  { value: '50', suffix: '+', label: 'Elite Coaches' },
  { value: '98.6', suffix: '%', label: 'Success Rate' },
  { value: '1.2', suffix: 'M+', label: 'Calories Burned' },
];

export default function Stats() {
  return (
    <section className="relative py-20 bg-bg-dark border-y border-white/5 overflow-hidden">
      {/* Background radial spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-brand/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
        >
          {STATS_DATA.map((stat, idx) => (
            <div 
              key={stat.label} 
              className={`flex flex-col items-center justify-center text-center p-6 ${
                idx !== STATS_DATA.length - 1 ? 'lg:border-r lg:border-white/5' : ''
              }`}
            >
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-2 font-display">
                <Counter value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-white/40 text-xs md:text-sm tracking-[0.2em] uppercase font-semibold">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
