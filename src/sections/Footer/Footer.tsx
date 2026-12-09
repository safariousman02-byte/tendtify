const LINKS = [
  {
    title: "Shop",
    links: ["New Arrivals", "Best Sellers", "Dresses", "Accessories"],
  },
  {
    title: "Help",
    links: ["Shipping & Returns", "Size Guide", "Track Order", "Contact Us"],
  },
  {
    title: "About",
    links: ["Our Story", "Sustainability", "Careers", "Press"],
  },
];

const SOCIALS = [
  // ... (keep the existing SOCIALS array exactly as it is) ...
  {
    name: "Instagram",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-4 w-4"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-4 w-4"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-4 w-4"
      >
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-4 w-4"
      >
        <path
          d="M9 19c-1.5-2-2-4-2-6a7 7 0 1 1 14 0c0 4-3 7-7 7-1 0-2 0-3-1l-1 5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-4 w-4"
      >
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-4 w-4"
      >
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    // ADDED: mx-auto max-w-[90rem] rounded-3xl border-4 border-seashell mb-8
    // This creates a bordered card effect with space below it
    <footer id="contact" className="mx-auto mb-8 max-w-[90rem] rounded-3xl border-4 border-seashell bg-cocoa text-seashell shadow-2xl">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <span className="font-serif text-2xl font-semibold tracking-tight">
              Tendtify
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-seashell/70">
              Timeless pieces for the modern wardrobe. Thoughtfully curated,
              effortlessly yours.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href="#"
                  aria-label={s.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-seashell transition hover:bg-white/20"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {LINKS.map((col) => (
            <div key={col.title}>
              <h3 className="font-serif text-lg text-seashell">{col.title}</h3>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-seashell/70 transition hover:text-seashell"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Developer Section */}
        <div className="mt-16 rounded-2xl border border-white/10 bg-white/5 p-6 sm:flex sm:items-center sm:justify-between">
          <div>
            <h4 className="font-serif text-lg text-seashell">Developed by</h4>
            <p className="mt-1 text-sm text-seashell/70">
              Crafted with React, Vite & Tailwind CSS.
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-seashell transition hover:bg-white/20"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-seashell transition hover:bg-white/20"
            >
              LinkedIn
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-seashell transition hover:bg-white/20"
            >
              Twitter / X
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-seashell/50">
            © {new Date().getFullYear()} Tendtify. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-seashell/50">
            <a href="#" className="hover:text-seashell">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-seashell">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
