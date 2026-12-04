const TESTIMONIALS = [
  {
    quote:
      "The quality is unmatched. I've worn the silk dress three times and it still looks brand new. Tendtify is my new go-to.",
    author: "Elena R.",
    location: "New York, NY",
  },
  {
    quote:
      "Finally, a brand that gets it. The fit is flawless, the packaging is gorgeous, and the shipping was incredibly fast.",
    author: "Marcus T.",
    location: "London, UK",
  },
  {
    quote:
      "I was hesitant to order online, but the 30-day return policy made it easy. Turns out, I didn't need it—I kept everything!",
    author: "Chloe M.",
    location: "Paris, France",
  },
  // --- NEW TESTIMONIALS BELOW ---
  {
    quote:
      "The cashmere sweater is the softest thing I own. Worth every single penny. I've already bought one for my sister.",
    author: "Sofia L.",
    location: "Milan, Italy",
  },
  {
    quote:
      "Customer service is actually helpful. I had a sizing question and they responded in under 10 minutes. Unheard of.",
    author: "James K.",
    location: "Sydney, Australia",
  },
  {
    quote:
      "I love that they use sustainable materials without sacrificing style. It's rare to find a brand that cares about both.",
    author: "Amara O.",
    location: "Toronto, Canada",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-seashell py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-cocoa/50">
            The word on the street
          </p>
          <h2 className="mt-3 font-serif text-3xl text-cocoa sm:text-4xl">
            Loved by you
          </h2>
        </div>

        {/* Changed to md:grid-cols-2 lg:grid-cols-3 to fit 6 items */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="flex flex-col justify-between rounded-3xl border border-white/40 bg-white/35 p-8 shadow-lg backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div>
                {/* 5 Stars */}
                <div className="mb-4 flex gap-1 text-vermilion">
                  {"★★★★★".split("").map((star, idx) => (
                    <span key={idx}>{star}</span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-cocoa/80">
                  "{t.quote}"
                </p>
              </div>

              {/* Author info */}
              <div className="mt-8 border-t border-cocoa/10 pt-4">
                <p className="font-serif text-base text-cocoa">{t.author}</p>
                <p className="text-xs uppercase tracking-wider text-cocoa/50">
                  {t.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
