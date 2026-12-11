// src/features/products/ProductGrid.tsx
import type { Product } from './api';
import ProductCard from './ProductCard';

interface ProductGridProps {
  title: string;
  products: Product[] | null;
  loading: boolean;
  error: string | null;
  retry: () => void;
  showAddButton?: boolean;
  showRating?: boolean;
}

export default function ProductGrid({ title, products, loading, error, retry, showAddButton, showRating }: ProductGridProps) {
  return (
    <div className="flex w-full flex-col">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl text-[#3A2318] sm:text-2xl">{title}</h2>
        <button className="text-xs font-medium text-[#3A2318]/60 underline-offset-4 hover:text-[#3A2318] hover:underline">
          View all
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex gap-3 overflow-x-auto pb-4 hide-scrollbar">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] w-[140px] shrink-0 animate-pulse rounded-[1.2rem] bg-[#3A2318]/10 sm:w-full" />
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="rounded-2xl border border-vermilion/20 bg-vermilion/5 p-4 text-center">
          <p className="text-sm text-vermilion">Couldn't load products.</p>
          <button onClick={retry} className="mt-2 rounded-full bg-vermilion px-4 py-1.5 text-xs font-medium text-white">
            Retry
          </button>
        </div>
      )}

      {/* Grid (Horizontal scroll on mobile, 4 cols on desktop) */}
      {products && !loading && !error && (
        <div className="flex gap-3 overflow-x-auto pb-4 hide-scrollbar snap-x md:grid md:grid-cols-4 md:overflow-visible md:pb-0">
          {products.map((product) => (
            <div key={product.id} className="w-[140px] shrink-0 snap-start sm:w-[160px] md:w-auto">
              <ProductCard 
                product={product} 
                showAddButton={showAddButton} 
                showRating={showRating} 
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}