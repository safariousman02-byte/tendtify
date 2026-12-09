// src/sections/FAQ/FAQ.tsx
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  {
    question: 'How do I know which size to order?',
    answer: 'Once you create an account, you will have access to our detailed size guide and personalized recommendations based on your style profile.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-day return policy for all unworn items with tags attached. Returns are free and easy to process directly from your dashboard.',
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Yes! Tendtify ships worldwide. Shipping costs and delivery times will be calculated at checkout based on your location.',
  },
  {
    question: 'Are the products sustainably sourced?',
    answer: 'Absolutely. We are committed to ethical fashion. All our brands are vetted to ensure they meet our strict sustainability and fair labor standards.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First item open by default

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-seashell py-24">
      <div className="mx-auto max-w-3xl px-4">
        
        <div className="mb-12 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-cocoa/50">
            Got Questions?
          </p>
          <h2 className="mt-3 font-serif text-3xl text-cocoa sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {FAQS.map((faq, index) => (
            <div 
              key={index}
              className="overflow-hidden rounded-2xl border border-white/50 bg-white/40 shadow-sm backdrop-blur-md transition-colors hover:bg-white/50"
            >
              <button
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="font-medium text-cocoa">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="text-cocoa/60" size={20} />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-6 pb-5 pt-0 text-sm leading-relaxed text-cocoa/70">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}