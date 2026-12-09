// src/sections/HowItWorks/HowItWorks.tsx
import { motion } from 'framer-motion';
import { UserPlus, Compass, ShoppingBag } from 'lucide-react';

const STEPS = [
  {
    icon: <UserPlus size={24} />,
    title: 'Create an account',
    text: 'Join Tendtify in seconds to unlock your personal styling dashboard.',
  },
  {
    icon: <Compass size={24} />,
    title: 'Explore the edit',
    text: 'Browse our hand-picked collections and find pieces that speak to you.',
  },
  {
    icon: <ShoppingBag size={24} />,
    title: 'Elevate your wardrobe',
    text: 'Checkout securely and have your new favorites delivered to your door.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-seashell py-24">
      <div className="mx-auto max-w-6xl px-4">
        
        <div className="mb-16 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-cocoa/50">
            The Process
          </p>
          <h2 className="mt-3 font-serif text-3xl text-cocoa sm:text-4xl">
            How it works
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-8 left-1/6 right-1/6 h-px bg-cocoa/20 -z-10" />

          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="relative flex flex-col items-center text-center"
            >
              {/* Icon Circle (Glassmorphism) */}
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-white/40 text-cocoa shadow-md backdrop-blur-md">
                {step.icon}
              </div>
              
              <h3 className="font-serif text-xl text-cocoa mb-2">{step.title}</h3>
              <p className="text-sm text-cocoa/70 max-w-xs">{step.text}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}