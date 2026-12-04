export default function PromoBanner() {
  return (
    <section className="bg-seashell py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/40 bg-white/35 p-10 shadow-lg backdrop-blur-xl sm:p-16">
          {/* Soft gradient blob behind the glass */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-lux-gradient bg-[length:200%_200%] animate-gradient-pan opacity-20"
          />

          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.3em] text-cocoa/60">
              Limited time
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-cocoa sm:text-5xl">
              Take <span className="italic text-vermilion">20% off</span> your
              first order.
            </h2>
            <p className="mt-4 text-sm text-cocoa/70">
              Join the Tendtify list and enjoy an early-access discount on the
              new season edit.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#newsletter"
                className="rounded-full bg-cocoa px-7 py-3 text-sm font-medium text-seashell transition hover:bg-cocoa/90"
              >
                Claim offer
              </a>
              <a
                href="/shop"
                className="rounded-full border border-cocoa/30 px-7 py-3 text-sm font-medium text-cocoa transition hover:bg-white/40"
              >
                Browse new in
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
