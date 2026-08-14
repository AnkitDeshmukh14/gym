import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setJoinModalOpen } from '../store/gymSlice';
import { X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function JoinModal() {
  const { joinModalOpen, joinPlanSelected } = useSelector((state) => state.gym);
  const dispatch = useDispatch();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    plan: joinPlanSelected || 'monthly',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', phone: '', plan: 'monthly' });
        dispatch(setJoinModalOpen({ open: false }));
      }, 3000);
    }
  };

  return (
    <AnimatePresence>
      {joinModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(setJoinModalOpen({ open: false }))}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="relative w-full max-w-lg glass-panel p-8 rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
          >
            {/* Ambient Back Glow */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-brand/10 rounded-full blur-3xl pointer-events-none" />

            <button
              onClick={() => dispatch(setJoinModalOpen({ open: false }))}
              className="absolute top-5 right-5 p-2 rounded-full text-white/50 hover:text-white hover:bg-white/5 transition-colors"
            >
              <X size={20} />
            </button>

            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-16 h-16 bg-brand/20 border border-brand rounded-full flex items-center justify-center mb-6 text-brand">
                  <Check size={32} />
                </div>
                <h3 className="text-2xl font-display font-bold mb-2">Welcome to AURA FIT!</h3>
                <p className="text-white/60 max-w-sm">
                  Your registration for the <span className="text-brand font-semibold capitalize">{formData.plan}</span> plan was successful. We will contact you shortly to schedule your orientation.
                </p>
              </motion.div>
            ) : (
              <div>
                <h3 className="text-3xl font-display font-bold text-white mb-2">
                  Begin Your <span className="text-brand">Transformation</span>
                </h3>
                <p className="text-white/60 text-sm mb-6">
                  Complete the form below to lock in elite access to training, custom nutrition, and luxury amenities.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-brand transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-brand transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +1 (555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-brand transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                      Select Plan
                    </label>
                    <select
                      value={formData.plan}
                      onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand transition-colors text-sm appearance-none cursor-pointer"
                    >
                      <option value="monthly" className="bg-bg-card">Monthly — $99/mo</option>
                      <option value="quarterly" className="bg-bg-card">Quarterly — $249 ($83/mo)</option>
                      <option value="annual" className="bg-bg-card">Annual — $799 ($66/mo)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-brand text-bg-dark font-bold rounded-xl mt-4 hover:bg-white hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-lg text-sm"
                  >
                    Confirm Registration
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
