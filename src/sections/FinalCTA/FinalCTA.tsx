// src/sections/FinalCTA/FinalCTA.tsx
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function FinalCTA() {
  return (
    <section className="bg-seashell py-24">
      <div className="mx-auto max-w-6xl px-4">
        
        <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-cocoa px-6 py-24 text-center shadow-2xl sm:px-12">
          
          {/* Subtle moving gradient inside the dark card */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-lux-gradient bg-[length:200%_200%] animate-gradient-pan opacity-20 mix-blend-overlay"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-col items-center"
          >
            <h2 className="font-serif text-4xl leading-tight text-seashell sm:text-5xl md:text-6xl max-w-3xl">
              Ready to define your <br/>
              <span className="italic text-vermilion">own</span> standard?
            </h2>
            
            <p className="mt-6 max-w-xl text-seashell/70">
              Join the Tendtify community today. Unlock exclusive access to our curated collections, personalized styling, and early drops.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                to="/signup"
                className="rounded-full bg-seashell px-8 py-4 text-sm font-semibold text-cocoa transition hover:bg-white hover:scale-105"
              >
                Create an Account
              </Link>
              <Link
                to="/signin"
                className="rounded-full border border-seashell/30 px-8 py-4 text-sm font-semibold text-seashell transition hover:bg-seashell/10"
              >
                Sign In
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}