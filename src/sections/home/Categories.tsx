// src/sections/home/Categories.tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getFashionCategories, getProductsByCategory, type Category } from '../../features/products/api';
import { useAsync } from '../../features/products/hooks';

export default function Categories() {
  const { data: categories, loading, error, retry } = useAsync<Category[]>(() =>
    getFashionCategories()
  );

  // We need state to store the image for each category
  const [coverImages, setCoverImages] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!categories) return;
    let cancelled = false;

    // Fetch 1 product from each category to get its image
    Promise.all(
      categories.map(async (cat) => {
        try {
          const products = await getProductsByCategory(cat.slug, 1);
          return [cat.slug, products[0]?.thumbnail || ''] as const;
        } catch {
          return [cat.slug, ''] as const;
        }
      })
    ).then((entries) => {
      if (!cancelled) setCoverImages(Object.fromEntries(entries));
    });

    return () => {
      cancelled = true;
    };
  }, [categories]);

  return (
    <section className="mt-12">
      <div className="mb-6 flex items-end justify-between">
        <h2 className="font-serif text-2xl text-[#3A2318] sm:text-3xl">Shop by Categories</h2>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-40 w-32 shrink-0 animate-pulse rounded-2xl bg-[#3A2318]/10" />
          ))}
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="rounded-2xl border border-vermilion/20 bg-vermilion/5 p-6 text-center">
          <p className="text-sm text-vermilion">Couldn't load categories.</p>
          <button onClick={retry} className="mt-3 rounded-full bg-vermilion px-5 py-2 text-sm font-medium text-white">
            Retry
          </button>
        </div>
      )}

      {/* Success State - Horizontal Scroll Container */}
      {categories && !loading && !error && (
        <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar snap-x">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/shop/${cat.slug}`}
              className="group relative flex h-44 w-36 shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[1.5rem] border border-white/40 shadow-sm"
            >
              {/* Background Image */}
              {coverImages[cat.slug] ? (
                <img
                  src={coverImages[cat.slug]}
                  alt={cat.name}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="absolute inset-0 bg-[#3A2318]/10" />
              )}

              {/* Bottom Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#3A2318]/60 via-transparent to-transparent" />

              {/* White Pill Text */}
              <div className="relative z-10 m-3 flex justify-center">
                <span className="rounded-full bg-white/90 px-4 py-1.5 text-[11px] font-medium text-[#3A2318] shadow-sm backdrop-blur-sm transition group-hover:bg-white">
                  {cat.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}