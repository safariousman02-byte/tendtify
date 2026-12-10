// src/sections/home/BrandRow.tsx
const BRANDS = ['VOGUE', 'ELLE', 'BAZAAR', 'COSMO', 'GRAZIA', 'MARIE CLAIRE'];

export default function BrandRow() {
  return (
    <section className="mt-16 text-center">
      <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-cocoa/40">
        As featured in
      </p>
      <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 opacity-50 transition hover:opacity-80">
        {BRANDS.map((brand) => (
          <span key={brand} className="font-serif text-lg tracking-widest text-cocoa sm:text-xl">
            {brand}
          </span>
        ))}
      </div>
    </section>
  );
}