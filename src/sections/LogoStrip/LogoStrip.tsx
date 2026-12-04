type Variant = "text" | "images";

const BRANDS = ["VOGUE", "ELLE", "BAZAAR", "COSMO", "MARIE CLAIRE", "GRAZIA"];

// Placeholder logo images (matching palette). Replace with real logos later.
const LOGO_IMAGES = [
  "https://placehold.co/240x80/FFF4E2/5D4037?text=VOGUE",
  "https://placehold.co/240x80/FFF4E2/5D4037?text=ELLE",
  "https://placehold.co/240x80/FFF4E2/5D4037?text=BAZAAR",
  "https://placehold.co/240x80/FFF4E2/5D4037?text=COSMO",
  "https://placehold.co/240x80/FFF4E2/5D4037?text=MARIE+CLAIRE",
  "https://placehold.co/240x80/FFF4E2/5D4037?text=GRAZIA",
];

export default function LogoStrip({ variant = "text" }: { variant?: Variant }) {
  return (
    <section className="bg-seashell">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="mb-6 text-center text-[11px] uppercase tracking-[0.3em] text-cocoa/50">
          As seen in — {variant}
        </p>

        {variant === "text" ? (
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {BRANDS.map((name) => (
              <li
                key={name}
                className="font-serif text-lg tracking-[0.2em] text-cocoa/40 transition hover:text-cocoa/70 sm:text-xl"
              >
                {name}
              </li>
            ))}
          </ul>
        ) : (
          <ul className="flex flex-wrap items-center justify-center gap-6">
            {LOGO_IMAGES.map((src, i) => (
              <li key={i} className="opacity-60 transition hover:opacity-100">
                <img
                  src={src}
                  alt={`Logo ${i + 1}`}
                  className="h-10 w-auto rounded-md"
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
