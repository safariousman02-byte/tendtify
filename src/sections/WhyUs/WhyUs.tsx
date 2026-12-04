const FEATURES = [
  {
    title: "Thoughtfully sourced",
    text: "Every piece is selected for quality, ethics, and lasting design.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
        <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Free express shipping",
    text: "Complimentary 2-day delivery on every order over $100.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" strokeLinejoin="round" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
      </svg>
    ),
  },
  {
    title: "Effortless returns",
    text: "Changed your mind? Send it back within 30 days, no questions asked.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-9 9Z" />
        <path d="M3 3v6h6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  // --- NEW REASONS BELOW ---
  {
    title: "Secure checkout",
    text: "Your data is protected with industry-standard 256-bit encryption.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <rect
          x="3"
          y="11"
          width="18"
          height="11"
          rx="2"
          strokeLinejoin="round"
        />
        <path
          d="M7 11V7a5 5 0 0 1 10 0v4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Curated weekly",
    text: "Fresh drops every Friday, hand-picked by our in-house stylists.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <path d="M12 2v20m10-10H2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="9" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Carbon-neutral delivery",
    text: "We offset 100% of shipping emissions on every single order.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <path
          d="M12 22c4-4 8-7 8-12a8 8 0 0 0-16 0c0 5 4 8 8 12Z"
          strokeLinejoin="round"
        />
        <path d="M12 13v-5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function WhyUs() {
  return (
    <section className="bg-seashell py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-cocoa/50">
            The Tendtify promise
          </p>
          <h2 className="mt-3 font-serif text-3xl text-cocoa sm:text-4xl">
            Why choose us
          </h2>
        </div>

        {/* Changed to sm:grid-cols-2 lg:grid-cols-3 to accommodate 6 items */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-3xl border border-white/40 bg-white/35 p-8 shadow-lg backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/50 text-cocoa">
                {f.icon}
              </div>
              <h3 className="font-serif text-xl text-cocoa">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cocoa/70">
                {f.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
