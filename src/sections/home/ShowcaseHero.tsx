// src/sections/home/ShowcaseHero.tsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ShowcaseHero() {
  return (
    <section className="relative overflow-hidden rounded-[2.5rem] bg-cocoa">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop"
          alt="Fashion editorial"
          className="h-full w-full object-cover object-center opacity-80"
        />
        {/* Gradient to make text readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-cocoa/90 via-cocoa/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-[500px] flex-col justify-center px-8 py-16 sm:px-12 md:px-16 lg:w-2/3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-seashell backdrop-blur-md">
            The New Season
          </span>
          
          <h1 className="font-serif text-5xl leading-[1.1] text-white sm:text-6xl md:text-7xl">
            Elevate your <br />
            <span className="italic text-peach">everyday</span> look.
          </h1>
          
          <p className="mt-6 max-w-md text-base text-white/80 sm:text-lg">
            Discover the latest curated pieces designed for the modern wardrobe. 
            Sophistication meets comfort.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/shop"
              className="rounded-full bg-seashell px-8 py-3.5 text-sm font-semibold text-cocoa shadow-lg transition hover:scale-105 hover:bg-white"
            >
              Shop Collection
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}