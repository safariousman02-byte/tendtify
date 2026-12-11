// src/sections/home/ShowcaseHero.tsx
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ShowcaseHero() {
  return (
    <section className="relative mt-4 flex min-h-[500px] overflow-hidden rounded-[2.5rem] border border-white/50 bg-gradient-to-br from-[#FDE1D9] via-[#FCEAE6] to-[#FFF4E2] shadow-sm">
      
      {/* 1. GIANT BACKGROUND TEXT ("COLLECTION") */}
      <div className="pointer-events-none absolute inset-x-0 top-4 flex justify-center overflow-hidden">
        <span className="font-serif text-[12vw] leading-none tracking-tighter text-white/40 mix-blend-overlay">
          COLLECTION
        </span>
      </div>

      {/* 2. MAIN CONTENT GRID */}
      <div className="relative z-10 grid w-full grid-cols-1 items-center px-8 py-12 sm:px-12 md:grid-cols-3 lg:px-16">
        
        {/* LEFT COLUMN: Text & Buttons */}
        <div className="flex flex-col items-start justify-center">
          <h1 className="font-serif text-5xl leading-[1.05] text-[#3A2318] sm:text-6xl lg:text-7xl">
            Dress the <br />
            moment
          </h1>
          <p className="mt-6 max-w-[250px] text-sm leading-relaxed text-[#3A2318]/70">
            Curated collections designed to inspire effortless elegance and timeless style.
          </p>
          
          {/* Arrows & CTA */}
          <div className="mt-8 flex flex-col gap-4">
            <div className="flex gap-2">
              <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white/50 text-cocoa transition hover:bg-white">
                <ChevronLeft size={14} />
              </button>
              <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white/50 text-cocoa transition hover:bg-white">
                <ChevronRight size={14} />
              </button>
            </div>
            <Link
              to="/shop"
              className="w-max rounded-full bg-[#E06A4E] px-6 py-3 text-sm font-medium text-white shadow-lg transition hover:scale-105 hover:bg-[#c95a40]"
            >
              Get the look
            </Link>
          </div>
        </div>

        {/* CENTER COLUMN: The Dress */}
        <div className="relative flex h-full items-center justify-center py-10 md:py-0">
          <img
  src="../../../public/Gemini_Generated_Image.png"
  alt="Featured Dress"
  className="h-[350px] w-auto object-contain drop-shadow-2xl sm:h-[450px] md:h-[400px] lg:h-[450px]"
/>
        </div>

        {/* RIGHT COLUMN: Price, Sizes, Floating Card */}
        <div className="relative flex h-full flex-col justify-center">
          
          {/* Price & Sizes */}
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-end gap-2 text-[#3A2318]">
              <span className="font-serif text-3xl font-medium">$380</span>
              <span className="mb-1 text-sm text-[#3A2318]/50 line-through">$450</span>
            </div>
            
            <div className="flex flex-col gap-2">
              <span className="text-xs text-[#3A2318]/70">Choose your size</span>
              <div className="flex gap-2">
                <button className="flex h-8 w-8 items-center justify-center rounded-full border border-[#3A2318]/20 text-xs font-medium transition hover:bg-[#3A2318] hover:text-white">S</button>
                <button className="flex h-8 w-8 items-center justify-center rounded-full border border-[#3A2318]/20 text-xs font-medium transition hover:bg-[#3A2318] hover:text-white">M</button>
                <button className="flex h-8 w-8 items-center justify-center rounded-full border border-[#3A2318]/20 text-xs font-medium transition hover:bg-[#3A2318] hover:text-white">L</button>
              </div>
            </div>

            <button className="mt-2 w-full max-w-[160px] rounded-full bg-[#E06A4E] py-3 text-sm font-medium text-white shadow-md transition hover:bg-[#c95a40]">
              Add to Bag
            </button>
          </div>

          {/* FLOATING "PREVIEW NEXT" GLASS CARD */}
          <div className="absolute -bottom-6 right-0 hidden w-[200px] items-center gap-3 rounded-2xl border border-white/60 bg-white/40 p-3 shadow-xl backdrop-blur-md sm:flex lg:bottom-0 lg:right-0">
            <div className="flex flex-col">
              <span className="text-xs font-medium text-[#3A2318]">Preview the</span>
              <span className="text-xs font-medium text-[#3A2318]">next product</span>
            </div>
            <div className="h-12 w-12 shrink-0 rounded-lg bg-white/50 p-1">
              <img 
                src="https://cdn.dummyjson.com/product-images/womens-dresses/evening-dress/1.webp" 
                alt="Next product" 
                className="h-full w-full object-cover rounded-md"
              />
            </div>
          </div>

        </div>
      </div>

      {/* 3. BOTTOM BAR: Text */}
      <div className="absolute bottom-6 left-8 right-8 flex items-center justify-center md:justify-between">
        <p className="hidden text-xs text-[#3A2318]/60 md:block">Crafted for modern silhouettes</p>
      </div>

    </section>
  );
}