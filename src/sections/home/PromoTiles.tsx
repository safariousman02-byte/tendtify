// src/sections/home/PromoTiles.tsx
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const TILES = [
  {
    id: 1,
    title: "Women's New Arrivals",
    subtitle: "Soft silhouettes & bold colors.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    link: "/shop/womens-dresses",
  },
  {
    id: 2,
    title: "Men's Essentials",
    subtitle: "Elevated basics for the modern man.",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop",
    link: "/shop/mens-shirts",
  },
];

export default function PromoTiles() {
  return (
    <section className="mt-12 grid gap-4 sm:grid-cols-2">
      {TILES.map((tile) => (
        <Link
          key={tile.id}
          to={tile.link}
          className="group relative flex h-[320px] overflow-hidden rounded-[2rem] border border-white/40 shadow-sm"
        >
          {/* Image */}
          <img
            src={tile.image}
            alt={tile.title}
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/20 to-transparent" />

          {/* Text Content */}
          <div className="relative z-10 mt-auto flex w-full items-end justify-between p-6 sm:p-8">
            <div>
              <h3 className="font-serif text-2xl text-white sm:text-3xl">
                {tile.title}
              </h3>
              <p className="mt-1 text-sm text-white/80">{tile.subtitle}</p>
            </div>
            
            {/* Glass Arrow Button */}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white backdrop-blur-md transition group-hover:bg-white group-hover:text-cocoa">
              <ArrowRight size={18} />
            </div>
          </div>
        </Link>
      ))}
    </section>
  );
}