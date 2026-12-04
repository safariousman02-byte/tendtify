import { getFashionCategories } from "../../api/products";
import type { Category } from "../../api/products";
import { useAsync } from "../../hooks/useProducts";

export default function Categories() {
  const {
    data: categories,
    loading,
    error,
    retry,
  } = useAsync<Category[]>(() => getFashionCategories());

  return (
    <section className="bg-seashell">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-cocoa/50">
            Shop by
          </p>
          <h2 className="mt-2 font-serif text-3xl text-cocoa sm:text-4xl">
            Categories
          </h2>
        </div>

        {loading && (
          <div className="flex flex-wrap justify-center gap-3">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="h-9 w-28 animate-pulse rounded-full bg-cocoa/10"
              />
            ))}
          </div>
        )}

        {error && (
          <div className="mx-auto max-w-md rounded-2xl border border-white/40 bg-white/35 p-6 text-center text-sm text-cocoa backdrop-blur-xl">
            <p>Couldn’t load categories.</p>
            <button
              onClick={retry}
              className="mt-4 rounded-full bg-cocoa px-5 py-2 text-seashell"
            >
              Retry
            </button>
          </div>
        )}

        {categories && !loading && !error && (
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((c) => (
              <a
                key={c.slug}
                href={`/shop/${c.slug}`}
                className="rounded-full border border-white/40 bg-white/35 px-5 py-2 text-sm text-cocoa shadow-sm backdrop-blur-xl transition hover:bg-white/55"
              >
                {c.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
