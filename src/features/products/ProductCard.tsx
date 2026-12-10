// src/features/products/ProductCard.tsx
import { Link } from 'react-router-dom';
import type { Product } from './api';

export default function ProductCard({ product }: { product: Product }) {
  // Format the rating to 1 decimal place (e.g., 4.5)
  const rating = Math.round(product.rating * 10) / 10;

  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-white/50 bg-white/30 shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/50 hover:shadow-xl"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-white/20 p-4">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
        />
        
        {/* Hover "Add to Cart" Button */}
        <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button className="w-full rounded-full bg-cocoa py-2.5 text-xs font-semibold text-seashell shadow-md transition hover:bg-cocoa/90">
            Quick Add
          </button>
        </div>
      </div>

      {/* Details Container */}
      <div className="flex flex-1 flex-col p-5">
        {/* Category */}
        <p className="mb-1 text-[10px] uppercase tracking-widest text-cocoa/50">
          {product.category.replace('-', ' ')}
        </p>
        
        {/* Title */}
        <h3 className="line-clamp-1 font-serif text-lg text-cocoa">
          {product.title}
        </h3>

        {/* Price & Rating */}
        <div className="mt-auto flex items-center justify-between pt-4">
          <p className="font-medium text-cocoa">
            ${product.price.toFixed(2)}
          </p>
          <div className="flex items-center gap-1 rounded-full bg-cocoa/5 px-2 py-1">
            <span className="text-xs text-vermilion">★</span>
            <span className="text-xs font-medium text-cocoa/70">{rating}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}