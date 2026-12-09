// src/sections/BrandPromise/BrandPromise.tsx
import { motion } from 'framer-motion';

export default function BrandPromise() {
  return (
    <section id="promise" className="bg-seashell py-24">
      <div className="mx-auto max-w-4xl px-4 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-cocoa/50 mb-6">
            Our Promise
          </p>
          <h2 className="font-serif text-3xl leading-snug text-cocoa sm:text-4xl md:text-5xl md:leading-tight">
            We believe that true elegance isn't just about what you wear—it's about how you feel. <br className="hidden md:block" />
            <span className="italic text-vermilion"> Tendtify </span> curates pieces that transcend trends, empowering you to express your authentic self every single day.
          </h2>
        </motion.div>

      </div>
    </section>
  );
}