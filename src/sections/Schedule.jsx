import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setScheduleDay, setJoinModalOpen } from '../store/gymSlice';
import { Clock, User, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const CLASSES_DATA = {
  Monday: [
    { name: 'Powerlifting Peak', time: '06:00 AM - 07:30 AM', trainer: 'Marcus Vance', location: 'Strength Vault' },
    { name: 'Metcon Conditioning', time: '09:00 AM - 10:00 AM', trainer: 'Damon Cross', location: 'CrossFit Box' },
    { name: 'Aesthetics Hypertrophy', time: '05:00 PM - 06:30 PM', trainer: 'Marcus Vance', location: 'Hammer Deck' },
  ],
  Tuesday: [
    { name: 'Olympic Snatch Clinic', time: '07:00 AM - 08:30 AM', trainer: 'Sarah Sterling', location: 'Lifting Platform' },
    { name: 'Core & Flex Mobility', time: '10:00 AM - 11:00 AM', trainer: 'Sarah Sterling', location: 'Wellness Bay' },
    { name: 'HIIT Cardio Blast', time: '06:00 PM - 07:00 PM', trainer: 'Damon Cross', location: 'VO2 Deck' },
  ],
  Wednesday: [
    { name: 'Metcon Shred', time: '06:00 AM - 07:30 AM', trainer: 'Damon Cross', location: 'CrossFit Box' },
    { name: 'Advanced Hypertrophy', time: '05:00 PM - 06:30 PM', trainer: 'Marcus Vance', location: 'Hammer Deck' },
  ],
  Thursday: [
    { name: 'Olympic Clean & Jerk', time: '07:00 AM - 08:30 AM', trainer: 'Sarah Sterling', location: 'Lifting Platform' },
    { name: 'Deep Release Yoga', time: '10:00 AM - 11:30 AM', trainer: 'Sarah Sterling', location: 'Wellness Bay' },
  ],
  Friday: [
    { name: 'Power Compound Blast', time: '08:00 AM - 09:30 AM', trainer: 'Marcus Vance', location: 'Strength Vault' },
    { name: 'Cardio Row & Core', time: '05:00 PM - 06:00 PM', trainer: 'Damon Cross', location: 'VO2 Deck' },
  ],
  Saturday: [
    { name: 'Weekend Warrior CrossFit', time: '09:00 AM - 10:30 AM', trainer: 'Damon Cross', location: 'CrossFit Box' },
  ],
  Sunday: [
    { name: 'Active Recovery Flow', time: '10:00 AM - 11:30 AM', trainer: 'Sarah Sterling', location: 'Wellness Bay' },
  ]
};

export default function Schedule() {
  const dispatch = useDispatch();
  const activeDay = useSelector((state) => state.gym.activeScheduleDay);

  const handleBookSeat = () => {
    dispatch(setJoinModalOpen({ open: true, plan: 'monthly' }));
  };

  return (
    <section id="schedule" className="relative py-32 bg-bg-dark overflow-hidden border-t border-white/5">
      {/* Background Accent Spot */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold text-brand uppercase tracking-widest">
            Weekly Agenda
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-4 mb-6 tracking-tight">
            TRAINING <span className="text-gradient-brand">TIMELINE</span>
          </h2>
          <p className="text-white/50 text-lg font-light leading-relaxed">
            Plan your week with our structured agenda. Every class is designed for elite-level programming, coaching, and safety.
          </p>
        </div>

        {/* Day Selector Navigation Tab */}
        <div className="flex justify-start lg:justify-center overflow-x-auto pb-6 mb-12 gap-3 no-scrollbar scroll-smooth">
          {DAYS.map((day) => (
            <button
              key={day}
              onClick={() => dispatch(setScheduleDay(day))}
              className={`px-6 py-3 rounded-full text-sm font-semibold tracking-wider transition-all duration-300 flex-shrink-0 border uppercase ${
                activeDay === day
                  ? 'bg-brand text-bg-dark border-brand shadow-lg shadow-brand/10'
                  : 'bg-white/5 border-white/5 hover:border-white/10 text-white/70'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Schedule Timeline Cards */}
        <div className="max-w-5xl mx-auto min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-6"
            >
              {CLASSES_DATA[activeDay]?.map((cls, idx) => (
                <div
                  key={`${cls.name}-${idx}`}
                  className="glass-panel hover:border-brand/35 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 transition-all duration-300 group"
                >
                  
                  {/* Left part: Time & Title */}
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    {/* Time Badge */}
                    <div className="flex items-center gap-2.5 text-brand bg-brand/10 border border-brand/20 px-4 py-2.5 rounded-2xl w-fit">
                      <Clock size={16} />
                      <span className="text-xs font-bold tracking-wider uppercase font-display">{cls.time}</span>
                    </div>

                    {/* Class Name */}
                    <div>
                      <h4 className="text-2xl font-display font-bold text-white group-hover:text-brand transition-colors duration-300">
                        {cls.name}
                      </h4>
                    </div>
                  </div>

                  {/* Middle part: Trainer & Room */}
                  <div className="flex flex-wrap items-center gap-6 text-white/50 text-sm font-light">
                    <div className="flex items-center gap-2">
                      <User size={15} className="text-brand" />
                      <span>{cls.trainer}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={15} className="text-brand" />
                      <span>{cls.location}</span>
                    </div>
                  </div>

                  {/* Right part: CTA Booking */}
                  <div>
                    <button
                      onClick={handleBookSeat}
                      className="px-6 py-2.5 bg-white/5 border border-white/10 group-hover:bg-brand group-hover:text-bg-dark group-hover:border-brand text-white font-bold text-sm tracking-wider uppercase rounded-xl transition-all duration-300"
                    >
                      Book Seat
                    </button>
                  </div>

                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
