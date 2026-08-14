import React from 'react';
import BMICalculator from '../components/BMICalculator';

export default function BMICalculatorSection() {
  return (
    <section className="relative py-32 bg-bg-dark overflow-hidden border-t border-white/5">
      {/* Background Accent Ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-brand/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand uppercase tracking-widest">
            Biometrics
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-4 mb-6 tracking-tight">
            CHECK YOUR <span className="text-gradient-brand">COMPOSITION</span>
          </h2>
          <p className="text-white/50 text-lg font-light leading-relaxed">
            Quickly estimate your Body Mass Index (BMI). Keep in mind that muscular builds may record high index values, which is why our trainers audit biometrics directly.
          </p>
        </div>

        {/* Interactive Widget */}
        <BMICalculator />

      </div>
    </section>
  );
}
