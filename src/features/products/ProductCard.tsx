// src/features/products/ProductCard.tsx
import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import type { Product } from './api';

interface ProductCardProps {
  product: Product;
  showAddButton?: boolean;
  showRating?: boolean;
}

export default function ProductCard({ product, showAddButton = false, showRating = false }: ProductCardProps) {
  const rating = Math.round(product.rating * 10) / 10;

  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative flex flex-col overflow-hidden rounded-[1.2rem] bg-white/40 p-3 shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/60 hover:shadow-lg border border-white/50"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-white/20 mb-3">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        
        {/* Heart Icon */}
        <button className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/70 text-[#3A2318] shadow-sm backdrop-blur-md transition hover:bg-white hover:text-vermilion">
          <Heart size={14} />
        </button>

        {/* Star Rating (Only if showRating is true) */}
        {showRating && (
          <div className="absolute left-2 top-2 flex gap-0.5 text-[10px] text-vermilion drop-shadow-md">
            {'★★★★★'.split('').map((star, i) => (
              <span key={i}>{star}</span>
            ))}
          </div>
        )}
      </div>

      {/* Details Container */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="line-clamp-1 font-sans text-xs font-medium text-[#3A2318]">
            {product.title}
          </h3>
          <p className="mt-1 text-sm font-semibold text-[#3A2318]">
            ${product.price.toFixed(2)}
          </p>
        </div>

        {/* Add Button (Only if showAddButton is true) */}
        {showAddButton && (
          <div className="mt-3 flex justify-end">
            <button className="flex h-6 w-6 items-center justify-center rounded-full bg-white/60 text-[#3A2318] transition hover:bg-[#3A2318] hover:text-white shadow-sm">
              <Plus size={14} />
            </button>
          </div>
        )}
      </div>
    </Link>
  );
}