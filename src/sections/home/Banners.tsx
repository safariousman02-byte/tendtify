// src/sections/home/Banners.tsx
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Banners() {
  return (
    <section className="mt-20 flex flex-col gap-6">
      
      {/* Banner 1: Split Screen (Image Left, Text Right) */}
      <div className="flex flex-col overflow-hidden rounded-[2rem] bg-cocoa sm:flex-row">
        {/* Image Side */}
        <div className="relative h-64 w-full sm:h-auto sm:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1000&auto=format&fit=crop"
            alt="Accessories"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        
        {/* Text Side */}
        <div className="flex w-full flex-col justify-center p-8 sm:w-1/2 sm:p-12 lg:p-16">
          <h2 className="font-serif text-3xl text-seashell sm:text-4xl">
            The Accessories <br />
            <span className="italic text-peach">Edit.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm text-seashell/70">
            Complete your look with our hand-picked selection of bags, jewellery, and watches.
          </p>
          <Link
            to="/shop/accessories"
            className="mt-8 inline-flex w-max items-center gap-2 rounded-full border border-seashell/30 px-6 py-3 text-sm font-medium text-seashell transition hover:bg-seashell/10"
          >
            Explore Accessories <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Banner 2: Full Width with Overlay */}
      <div className="relative flex h-[300px] items-center justify-center overflow-hidden rounded-[2rem]">
        <img
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop"
          alt="Summer Collection"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative z-10 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-white/80">Limited Time</p>
          <h2 className="mt-3 font-serif text-4xl text-white sm:text-5xl">
            Summer Sale
          </h2>
          <Link
            to="/shop/sale"
            className="mt-6 inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-cocoa transition hover:scale-105"
          >
            Shop the Sale
          </Link>
        </div>
      </div>

    </section>
  );
}