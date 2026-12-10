// src/sections/home/Categories.tsx
import { getFashionCategories, type Category } from '../../features/products/api';
import { useAsync } from '../../features/products/hooks';
import { Link } from 'react-router-dom';

export default function Categories() {
  const { data: categories, loading, error, retry } = useAsync<Category[]>(() =>
    getFashionCategories()
  );

  return (
    <section className="mt-16">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="font-serif text-2xl text-cocoa sm:text-3xl">Shop by Category</h2>
          <p className="mt-1 text-sm text-cocoa/60">Find exactly what you're looking for.</p>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex flex-wrap gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-10 w-28 animate-pulse rounded-full bg-cocoa/10" />
          ))}
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="rounded-2xl border border-vermilion/20 bg-vermilion/5 p-6 text-center">
          <p className="text-sm text-vermilion">Couldn't load categories.</p>
          <button
            onClick={retry}
            className="mt-3 rounded-full bg-vermilion px-5 py-2 text-sm font-medium text-white transition hover:bg-vermilion/90"
          >
            Retry
          </button>
        </div>
      )}

      {/* Success State */}
      {categories && !loading && !error && (
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/shop/${cat.slug}`}
              className="rounded-full border border-white/60 bg-white/40 px-6 py-2.5 text-sm font-medium text-cocoa shadow-sm backdrop-blur-md transition hover:bg-white hover:shadow-md"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}