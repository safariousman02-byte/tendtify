// src/sections/Showcase/Showcase.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Hardcoded high-quality fashion items from DummyJSON for the showcase
const SHOWCASE_ITEMS = [
  {
    id: 1,
    title: "Black Floral Gown",
    price: 129.99,
    image: "https://cdn.dummyjson.com/product-images/womens-dresses/black-women's-gown/1.webp",
    bgColor: "#EFC9FF", // Lilac
    textColor: "#5D4037", // Cocoa
  },
  {
    id: 2,
    title: "Silk Evening Dress",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop",
    bgColor: "#FFAB76", // Peach
    textColor: "#5D4037",
  },
  {
    id: 3,
    title: "Classic Leather Bag",
    price: 249.99,
    image: "https://cdn.dummyjson.com/product-images/womens-bags/blue-women's-handbag/1.webp",
    bgColor: "#FF521C", // Vermilion
    textColor: "#FFF4E2", // Seashell (for dark bg)
  },
  {
    id: 4,
    title: "Statement Earrings",
    price: 45.00,
    image: "https://cdn.dummyjson.com/product-images/womens-jewellery/green-crystal-earring/1.webp",
    bgColor: "#FFF4E2", // Seashell
    textColor: "#5D4037", 
  }
];

export default function Showcase() {
  const [index, setIndex] = useState(0);
  const currentItem = SHOWCASE_ITEMS[index];
  const nextItem = SHOWCASE_ITEMS[(index + 1) % SHOWCASE_ITEMS.length];

  const handleNext = () => setIndex((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
  const handlePrev = () => setIndex((prev) => (prev - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length);

  return (
    <motion.section
      id="showcase" animate={{ backgroundColor: currentItem.bgColor }}
      animate={{ backgroundColor: currentItem.bgColor }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="relative overflow-hidden py-24 min-h-[700px] flex items-center"
    >
      <div className="mx-auto w-full max-w-6xl px-4">
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* LEFT: Text & CTA */}
          <div className="order-2 md:order-1 relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
                style={{ color: currentItem.textColor }}
              >
                <p className="text-xs uppercase tracking-[0.3em] mb-4 opacity-70">
                  The Showcase
                </p>
                <h2 className="font-serif text-5xl md:text-7xl mb-4 leading-tight">
                  {currentItem.title}
                </h2>
                <p className="text-2xl font-light mb-8">
                  ${currentItem.price.toFixed(2)}
                </p>
                
                <Link
                  to="/signup"
                  className="inline-block rounded-full px-8 py-4 text-sm font-medium transition hover:scale-105"
                  style={{ 
                    backgroundColor: currentItem.textColor, 
                    color: currentItem.bgColor 
                  }}
                >
                  Sign up to see the full collection
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: Floating Image */}
          <div className="order-1 md:order-2 flex justify-center items-center relative h-[400px] md:h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotate: 2 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="absolute w-64 h-80 md:w-80 md:h-[400px] rounded-[2rem] overflow-hidden border border-white/40 bg-white/20 shadow-2xl backdrop-blur-sm"
              >
                <img 
                  src={currentItem.image} 
                  alt={currentItem.title} 
                  className="w-full h-full object-cover" 
                />
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button 
              onClick={handlePrev}
              className="absolute left-0 z-20 p-3 rounded-full bg-white/30 backdrop-blur-md border border-white/40 hover:bg-white/50 transition shadow-lg"
              style={{ color: currentItem.textColor }}
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={handleNext}
              className="absolute right-0 z-20 p-3 rounded-full bg-white/30 backdrop-blur-md border border-white/40 hover:bg-white/50 transition shadow-lg"
              style={{ color: currentItem.textColor }}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* BOTTOM: Next Item Thumbnail */}
        <div className="mt-12 flex justify-center md:justify-end">
          <button 
            onClick={handleNext}
            className="flex items-center gap-4 group"
          >
            <span className="text-xs uppercase tracking-widest opacity-60 group-hover:opacity-100 transition" style={{ color: currentItem.textColor }}>
              Up Next
            </span>
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/50 shadow-lg">
              <img src={nextItem.image} alt="Next" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
            </div>
          </button>
        </div>

      </div>
    </motion.section>
  );
}