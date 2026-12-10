// src/features/products/ProductGrid.tsx
import type { Product } from './api';
import ProductCard from './ProductCard';

interface ProductGridProps {
  title: string;
  subtitle: string;
  products: Product[] | null;
  loading: boolean;
  error: string | null;
  retry: () => void;
}

export default function ProductGrid({ title, subtitle, products, loading, error, retry }: ProductGridProps) {
  return (
    <section className="mt-16">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="font-serif text-2xl text-cocoa sm:text-3xl">{title}</h2>
          <p className="mt-1 text-sm text-cocoa/60">{subtitle}</p>
        </div>
        <button className="text-sm font-medium text-cocoa hover:underline underline-offset-4">
          View all
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] animate-pulse rounded-[1.5rem] bg-cocoa/10" />
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="rounded-2xl border border-vermilion/20 bg-vermilion/5 p-6 text-center">
          <p className="text-sm text-vermilion">Couldn't load products.</p>
          <button onClick={retry} className="mt-3 rounded-full bg-vermilion px-5 py-2 text-sm font-medium text-white">
            Retry
          </button>
        </div>
      )}

      {/* Grid */}
      {products && !loading && !error && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}