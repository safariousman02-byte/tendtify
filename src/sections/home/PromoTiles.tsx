// src/sections/home/PromoTiles.tsx
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const TILES = [
  {
    title: "New Arrivals",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Best Sellers",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Special Offers",
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=600&auto=format&fit=crop",
  },
];

export default function PromoTiles() {
  return (
    <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {TILES.map((tile, i) => (
        <Link
          key={i}
          to="/shop"
          className="group relative flex h-[220px] flex-col justify-start overflow-hidden rounded-[1.5rem] border border-white/40 bg-white/20 p-5 shadow-sm"
        >
          {/* Background Image */}
          <img
            src={tile.image}
            alt={tile.title}
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          
          {/* Text at the Top */}
          <div className="relative z-10 flex items-start justify-between">
            <h3 className="font-serif text-2xl text-[#3A2318] drop-shadow-sm">
              {tile.title}
            </h3>
            
            {/* Arrow Button (Top Right) */}
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/40 backdrop-blur-md text-[#3A2318] transition group-hover:bg-white group-hover:scale-105 shadow-sm">
              <ArrowRight size={16} />
            </div>
          </div>
        </Link>
      ))}
    </section>
  );
}