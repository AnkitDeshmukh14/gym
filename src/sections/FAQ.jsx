import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQ_DATA = [
  {
    question: "What is included in the Book Free Trial option?",
    answer: "Our free trial grants you full 1-day access to our premium facilities, locker rooms, saunas, and steam rooms. You will also receive a complimentary body composition scan and a brief consultation with one of our elite certified coaches.",
  },
  {
    question: "Can I freeze or suspend my membership?",
    answer: "Yes, you can suspend your membership free of charge for up to 30 days per calendar year. Suspensions must be requested at least 5 business days in advance via our mobile app or directly at the reception deck.",
  },
  {
    question: "Are personal training sessions included in my subscription?",
    answer: "Our Elite Monthly package includes 1 initial consultation. The VIP Quarterly package includes 3 sessions per month. Our Royal Annual package offers unlimited personal coaching sessions. Additional training blocks can be purchased separately.",
  },
  {
    question: "Is private valet parking available at the gym?",
    answer: "Absolutely. We offer complimentary private secure parking for all members. Royal Annual members receive exclusive covered executive parking spots closest to the main clubhouse entrance.",
  },
  {
    question: "What is your guest access policy?",
    answer: "VIP Quarterly members receive 2 guest passes per month. Royal Annual members receive 5 guest passes per month. Guests must be accompanied by the member and check in at the reception deck with a valid photo ID.",
  },
];

function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="border-b border-white/5 last:border-none py-6">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between text-left py-2 text-lg md:text-xl font-display font-bold text-white hover:text-brand transition-colors duration-300 group"
      >
        <span>{question}</span>
        <div className={`p-2 bg-white/5 border border-white/10 rounded-full group-hover:border-brand/35 text-white/50 group-hover:text-brand transition-all duration-300 ${
          isOpen ? 'rotate-180 bg-brand/10 border-brand/20 text-brand' : ''
        }`}>
          <ChevronDown size={18} />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="text-white/50 text-sm md:text-base font-light leading-relaxed mt-4 pr-12">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative py-32 bg-bg-dark overflow-hidden border-t border-white/5">
      {/* Background Accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-brand/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold text-brand uppercase tracking-widest">
            Inquiries
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-4 mb-6 tracking-tight">
            FREQUENTLY ASKED <span className="text-gradient-brand">QUESTIONS</span>
          </h2>
        </div>

        {/* FAQ Accordion List */}
        <div className="glass-panel p-8 md:p-12 rounded-[2.5rem] border border-white/5 shadow-2xl">
          {FAQ_DATA.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
