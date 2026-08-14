import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setBMIInput, calculateBMI } from '../store/gymSlice';

export default function BMICalculator() {
  const dispatch = useDispatch();
  const { weight, height, age, gender, result, category } = useSelector((state) => state.gym.bmi);

  // Trigger calculations on input changes
  useEffect(() => {
    dispatch(calculateBMI());
  }, [weight, height, dispatch]);

  const handleSliderChange = (field, value) => {
    dispatch(setBMIInput({ field, value: Number(value) }));
  };

  const handleGenderChange = (value) => {
    dispatch(setBMIInput({ field: 'gender', value }));
  };

  // Determine indicator position (min: 15, max: 40)
  const getGaugeRotation = () => {
    if (!result) return 0;
    const minBmi = 15;
    const maxBmi = 40;
    const percentage = Math.min(Math.max((result - minBmi) / (maxBmi - minBmi), 0), 1);
    // Rotate needle from -90deg to +90deg (180 degrees total range)
    return -90 + percentage * 180;
  };

  const getCategoryColor = () => {
    switch (category) {
      case 'Underweight': return 'text-blue-400';
      case 'Healthy Weight': return 'text-brand';
      case 'Overweight': return 'text-orange-400';
      case 'Obese': return 'text-red-500';
      default: return 'text-white';
    }
  };

  return (
    <div className="w-full max-w-4xl glass-panel p-8 md:p-12 rounded-[2.5rem] border border-white/5 shadow-2xl relative">
      {/* Ambient background glow inside the calculator */}
      <div className="absolute top-10 right-10 w-24 h-24 bg-brand/5 rounded-full blur-2xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Inputs (7 Columns) */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          
          {/* Gender Toggle */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-3">
              Select Gender
            </span>
            <div className="flex gap-4">
              {['male', 'female'].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleGenderChange(g)}
                  className={`flex-1 py-3 rounded-xl font-semibold text-sm capitalize border transition-all duration-300 ${
                    gender === g
                      ? 'bg-brand text-bg-dark border-brand shadow-lg shadow-brand/10'
                      : 'bg-white/5 border-white/5 hover:border-white/20 text-white/70'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Height Slider */}
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/50">
                Height
              </span>
              <span className="text-xl font-bold font-display text-white">
                {height} <span className="text-xs text-white/50 font-normal">cm</span>
              </span>
            </div>
            <input
              type="range"
              min="120"
              max="220"
              value={height}
              onChange={(e) => handleSliderChange('height', e.target.value)}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand"
            />
          </div>

          {/* Weight Slider */}
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/50">
                Weight
              </span>
              <span className="text-xl font-bold font-display text-white">
                {weight} <span className="text-xs text-white/50 font-normal">kg</span>
              </span>
            </div>
            <input
              type="range"
              min="40"
              max="150"
              value={weight}
              onChange={(e) => handleSliderChange('weight', e.target.value)}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand"
            />
          </div>

          {/* Age Selector */}
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/50">
                Age
              </span>
              <span className="text-xl font-bold font-display text-white">
                {age} <span className="text-xs text-white/50 font-normal">yrs</span>
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="80"
              value={age}
              onChange={(e) => handleSliderChange('age', e.target.value)}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand"
            />
          </div>

        </div>

        {/* Right Side: Circular Gauge & Score (5 Columns) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center text-center bg-white/[0.02] border border-white/5 p-8 rounded-3xl">
          
          {/* Gauge representation */}
          <div className="relative w-44 h-44 flex items-center justify-center">
            
            {/* Background Arch SVG */}
            <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Underweight */}
              <circle cx="50" cy="50" r="40" fill="none" stroke="#60a5fa" strokeWidth="4" strokeDasharray="125 250" strokeDashoffset="0" />
              {/* Healthy */}
              <circle cx="50" cy="50" r="40" fill="none" stroke="#e6fd52" strokeWidth="4" strokeDasharray="125 250" strokeDashoffset="-40" />
              {/* Overweight */}
              <circle cx="50" cy="50" r="40" fill="none" stroke="#fb923c" strokeWidth="4" strokeDasharray="125 250" strokeDashoffset="-80" />
              {/* Obese */}
              <circle cx="50" cy="50" r="40" fill="none" stroke="#ef4444" strokeWidth="4" strokeDasharray="125 250" strokeDashoffset="-120" />
            </svg>

            {/* Pointer needle */}
            <div 
              className="absolute w-2 h-20 bottom-1/2 left-[calc(50%-4px)] origin-bottom transition-transform duration-300 ease-out"
              style={{ transform: `rotate(${getGaugeRotation()}deg)` }}
            >
              <div className="w-1 bg-white h-12 mx-auto rounded-full shadow-lg" />
            </div>

            {/* Score circle center */}
            <div className="absolute w-28 h-28 bg-bg-card border border-white/10 rounded-full flex flex-col items-center justify-center shadow-lg">
              <span className="text-white/40 text-[10px] uppercase font-bold tracking-wider">Your BMI</span>
              <span className="text-3xl font-extrabold font-display text-white mt-1">{result || '--'}</span>
            </div>

          </div>

          {/* Feedback details */}
          {result && (
            <div className="mt-6">
              <p className={`text-xl font-bold font-display tracking-wide capitalize ${getCategoryColor()}`}>
                {category}
              </p>
              <p className="text-white/50 text-xs mt-2 font-light max-w-[200px] mx-auto leading-relaxed">
                {category === 'Healthy Weight' 
                  ? 'Excellent shape. Keep up your active lifestyle.' 
                  : 'Let our elite coaches structure a custom path to target your goals.'}
              </p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
