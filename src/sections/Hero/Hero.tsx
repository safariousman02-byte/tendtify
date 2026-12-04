import { motion } from "framer-motion";

// Placeholder hero image — swap this single line when you give me the real one
const HERO_IMAGE =
  "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/3.webp";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Moving gradient background (slow, 15s) */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0 -z-10
          bg-lux-gradient bg-[length:200%_200%]
          animate-gradient-pan
          opacity-30
        "
      />
      {/* Soft cream veil so text stays readable over the gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-seashell/60"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-24 pt-36 md:grid-cols-2 md:pt-44">
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-cocoa/60">
            THE TENDTIFY EDIT
          </p>

          {/* 2. Headline */}
          <h1 className="font-serif text-5xl leading-[1.05] text-cocoa sm:text-6xl md:text-7xl">
            The <span className="italic text-vermilion">modern</span> <br />
            standard.
          </h1>

          {/* 3. Subtext */}
          <p className="mt-6 max-w-md text-base text-cocoa/70">
            Timeless pieces for him and her. From statement outerwear to
            everyday essentials, find everything you need to complete your look.
          </p>

          {/* 4. Buttons (Optional: changed labels slightly) */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="/shop"
              className="rounded-full bg-cocoa px-7 py-3 text-sm font-medium text-seashell transition hover:bg-cocoa/90"
            >
              Shop the collection
            </a>
            <a
              href="/about"
              className="rounded-full border border-cocoa/30 px-7 py-3 text-sm font-medium text-cocoa transition hover:bg-white/40"
            >
              Explore new arrivals
            </a>
          </div>
        </motion.div>

        {/* Right: image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          {/* Framed image */}
          <div className="overflow-hidden rounded-[2rem] border border-white/40 bg-white/35 p-2 shadow-lg backdrop-blur-xl">
            <img
              src={HERO_IMAGE}
              alt="Featured fashion look"
              className="h-[420px] w-full rounded-[1.6rem] object-cover md:h-[560px]"
              loading="eager"
            />
          </div>

          {/* Small floating glass tag */}
          <div className="absolute -bottom-6 -left-4 rounded-2xl border border-white/40 bg-white/35 px-5 py-3 shadow-lg backdrop-blur-xl">
            <p className="text-xs uppercase tracking-widest text-cocoa/60">
              Featured
            </p>
            <p className="font-serif text-lg text-cocoa">The Gown Edit</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
