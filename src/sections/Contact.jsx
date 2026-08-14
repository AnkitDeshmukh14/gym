import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateContactField, submitContactStart, submitContactSuccess } from '../store/gymSlice';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  const dispatch = useDispatch();
  const { name, email, phone, message, loading, submitted } = useSelector((state) => state.gym.contactForm);

  const handleInputChange = (field, value) => {
    dispatch(updateContactField({ field, value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email && message) {
      dispatch(submitContactStart());
      // Simulate API call
      setTimeout(() => {
        dispatch(submitContactSuccess());
      }, 2000);
    }
  };

  return (
    <section id="contact" className="relative py-32 bg-bg-dark overflow-hidden border-t border-white/5">
      {/* Background Accent glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold text-brand uppercase tracking-widest">
            Get In Touch
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-4 mb-6 tracking-tight">
            START YOUR <span className="text-gradient-brand">JOURNEY</span>
          </h2>
          <p className="text-white/50 text-lg font-light leading-relaxed">
            Reach out to schedule a private walkthrough, consult with a nutritionist, or query corporate bookings.
          </p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
          
          {/* Left: Contact Info & Map (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            {/* Info blocks */}
            <div className="flex flex-col gap-6 text-left">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 border border-white/10 rounded-2xl text-brand">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">Facility Address</h4>
                  <p className="text-white/50 text-sm font-light mt-0.5">808 Titanium Boulevard, Suite 100, New York, NY</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 border border-white/10 rounded-2xl text-brand">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">Phone Hotline</h4>
                  <p className="text-white/50 text-sm font-light mt-0.5">+1 (800) 555-AURA (2872)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 border border-white/10 rounded-2xl text-brand">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">Email Enquiries</h4>
                  <p className="text-white/50 text-sm font-light mt-0.5">membership@aurafit.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 border border-white/10 rounded-2xl text-brand">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">Club Hours</h4>
                  <p className="text-white/50 text-sm font-light mt-0.5">Monday - Sunday: Open 24 Hours</p>
                </div>
              </div>
            </div>

            {/* Embedded map styled to dark theme */}
            <div className="w-full h-[250px] rounded-3xl overflow-hidden border border-white/10 relative">
              <iframe
                title="Aura Fit Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.25436394595!2d-74.11976373099951!3d40.69767006456079!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ 
                  border: 0, 
                  filter: 'grayscale(1) invert(0.9) contrast(1.2)',
                  opacity: 0.65,
                  transition: 'opacity 0.3s ease'
                }}
                allowFullScreen=""
                loading="lazy"
                className="hover:opacity-100"
              />
            </div>
          </div>

          {/* Right: Premium Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 md:p-12 rounded-[2.5rem] border border-white/5 shadow-2xl h-full flex flex-col justify-center">
              
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16 flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 bg-brand/20 border border-brand rounded-full flex items-center justify-center mb-6 text-brand">
                    <Check size={30} />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">Message Transmitted</h3>
                  <p className="text-white/50 text-sm max-w-sm">
                    Thank you. An elite advisor has received your request and will reach out to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-brand transition-colors text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-brand transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-brand transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                      Your Message
                    </label>
                    <textarea
                      required
                      rows="5"
                      placeholder="Share your goals with us..."
                      value={message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-brand transition-colors text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-fit px-8 py-4 bg-brand text-bg-dark font-bold rounded-xl hover:bg-white hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-lg text-sm flex items-center gap-2 cursor-pointer"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-bg-dark border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Submit Message</span>
                        <Send size={15} />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
