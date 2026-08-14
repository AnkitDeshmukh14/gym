import React from 'react';
import { motion } from 'framer-motion';
import { Check, Flame } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setJoinModalOpen } from '../store/gymSlice';

const PLANS_DATA = [
  {
    id: 'monthly',
    name: 'Elite Monthly',
    price: '₹99',
    period: '/ month',
    description: 'Perfect for standard high-performance training with unlimited facility access.',
    features: [
      '24/7 Unlimited Gym Access',
      'Locker room & Luxury Shower access',
      '1x Body Composition Analysis',
      'Free high-speed WiFi & Lounge',
    ],
    highlight: false,
    badge: 'Standard Access',
  },
  {
    id: 'quarterly',
    name: 'VIP Quarterly',
    price: '₹249',
    period: '/ 3 months',
    savings: 'Save 16%',
    description: 'Our most popular tier, adding dedicated personal coaching and custom nutrition plans.',
    features: [
      'Everything in Elite Monthly',
      '3x Personal Training Sessions / mo',
      'Customized Macro Nutrition Plan',
      'Access to Elite Group Classes',
      'Exclusive Guest Passes (2/mo)',
    ],
    highlight: true,
    badge: 'Most Popular',
  },
  {
    id: 'annual',
    name: 'Royal Annual',
    price: '₹799',
    period: '/ year',
    savings: 'Save 33%',
    description: 'The ultimate VIP transformation package with unlimited coaching and private perks.',
    features: [
      'Everything in VIP Quarterly',
      'Unlimited 1-on-1 Personal Training',
      'Weekly Biometrics & Body Scans',
      'Complimentary Protein Bar Shakes',
      'Luxury Towel & Apparel Valet',
      'Private Keyless VIP Locker',
    ],
    highlight: false,
    badge: 'Ultimate Value',
  },
];

export default function Pricing() {
  const dispatch = useDispatch();

  const handleSelectPlan = (planId) => {
    dispatch(setJoinModalOpen({ open: true, plan: planId }));
  };

  return (
    <section id="pricing" className="relative py-32 bg-bg-dark overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-brand/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="text-xs font-bold text-brand uppercase tracking-widest">
            Investment In Self
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-4 mb-6 tracking-tight">
            MEMBERSHIP <span className="text-gradient-brand">PLANS</span>
          </h2>
          <p className="text-white/50 text-lg font-light leading-relaxed">
            Invest in premium coaching, cutting-edge equipment, and luxury recovery spaces. Select the membership that aligns with your ambition.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PLANS_DATA.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`relative rounded-3xl ${
                plan.highlight 
                  ? 'border-2 border-brand/80 shadow-2xl shadow-brand/5 lg:-translate-y-4' 
                  : 'border border-white/5'
              } bg-bg-card/75 backdrop-blur-xl flex flex-col p-8 md:p-10 justify-between transition-all duration-300 hover:border-brand/40 group`}
            >
              {/* Inside Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-brand/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

              {/* Top part */}
              <div>
                {/* Badge header */}
                <div className="flex items-center justify-between mb-8">
                  <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase ${
                    plan.highlight 
                      ? 'bg-brand text-bg-dark' 
                      : 'bg-white/5 border border-white/10 text-white/70'
                  }`}>
                    {plan.badge}
                  </span>
                  {plan.savings && (
                    <span className="text-brand text-xs font-bold uppercase tracking-wider bg-brand/10 border border-brand/20 px-3 py-1 rounded-full">
                      {plan.savings}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-display font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-white/50 text-sm font-light leading-relaxed mb-6">{plan.description}</p>

                {/* Price Display */}
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-5xl md:text-6xl font-extrabold font-display text-white tracking-tight">{plan.price}</span>
                  <span className="text-white/40 text-sm font-light">{plan.period}</span>
                </div>

                {/* Divider */}
                <div className="h-[1px] bg-white/5 group-hover:bg-brand/10 transition-colors duration-300 mb-8" />

                {/* Features List */}
                <ul className="flex flex-col gap-4 mb-10">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3.5 text-sm text-white/70">
                      <div className={`mt-0.5 rounded-full flex items-center justify-center p-0.5 ${
                        plan.highlight ? 'text-brand' : 'text-white/40'
                      }`}>
                        <Check size={16} strokeWidth={3} />
                      </div>
                      <span className="font-light leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => handleSelectPlan(plan.id)}
                className={`w-full py-4 rounded-xl font-bold text-sm tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                  plan.highlight
                    ? 'bg-brand text-bg-dark hover:bg-white hover:shadow-xl hover:shadow-brand/5 hover:scale-[1.02] active:scale-95'
                    : 'bg-white/5 border border-white/10 hover:border-brand/40 text-white hover:bg-brand hover:text-bg-dark hover:scale-[1.02] active:scale-95'
                }`}
              >
                {plan.highlight && <Flame size={16} className="animate-pulse" />}
                <span>Begin Transformation</span>
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
