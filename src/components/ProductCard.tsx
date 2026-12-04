import type { Product } from "../api/products";

export default function ProductCard({ product }: { product: Product }) {
  const rating = Math.round(product.rating * 10) / 10; // 1 decimal

  return (
    <a
      href={`/product/${product.id}`}
      className="
        group relative block overflow-hidden
        rounded-3xl border border-white/40 bg-white/35
        shadow-lg backdrop-blur-xl
        transition duration-300
        hover:-translate-y-1 hover:shadow-2xl
      "
    >
      {/* Image */}
      <div className="aspect-square overflow-hidden rounded-t-3xl">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* Body */}
      <div className="space-y-1 p-4">
        <h3 className="line-clamp-1 font-serif text-base text-cocoa">
          {product.title}
        </h3>

        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-cocoa">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-xs text-cocoa/60">
            <span className="text-vermilion">★</span> {rating}
          </p>
        </div>
      </div>

      {/* Hover "Add" pill */}
      <span
        className="
          pointer-events-none absolute right-3 top-3
          translate-y-1 rounded-full bg-cocoa px-4 py-1.5
          text-xs font-medium text-seashell
          opacity-0 transition duration-300
          group-hover:translate-y-0 group-hover:opacity-100
        "
      >
        Add
      </span>
    </a>
  );
}
