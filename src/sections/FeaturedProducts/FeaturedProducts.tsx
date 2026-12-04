import { getTopProducts } from "../../api/products";
import type { Product } from "../../api/products";
import { useAsync } from "../../hooks/useProducts";
import ProductCard from "../../components/ProductCard";

export default function FeaturedProducts() {
  const { data, loading, error, retry } = useAsync<Product[]>(() =>
    getTopProducts(8),
  );

  return (
    <section className="bg-seashell">
      <div className="mx-auto max-w-6xl px-4 py-16">
        {/* Header */}
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-cocoa/50">
              Curated for you
            </p>
            <h2 className="mt-2 font-serif text-3xl text-cocoa sm:text-4xl">
              Loved by many
            </h2>
          </div>
          <a
            href="/shop"
            className="hidden rounded-full border border-cocoa/30 px-5 py-2 text-sm text-cocoa transition hover:bg-white/40 sm:inline-block"
          >
            View all
          </a>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[3/4] animate-pulse rounded-3xl bg-cocoa/10"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mx-auto max-w-md rounded-2xl border border-white/40 bg-white/35 p-6 text-center text-sm text-cocoa backdrop-blur-xl">
            <p>Couldn’t load products.</p>
            <button
              onClick={retry}
              className="mt-4 rounded-full bg-cocoa px-5 py-2 text-seashell"
            >
              Retry
            </button>
          </div>
        )}

        {/* Grid */}
        {data && !loading && !error && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {data.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
