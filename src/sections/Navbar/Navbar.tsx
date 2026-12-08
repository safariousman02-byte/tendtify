import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "../../components/Logo";
import { User } from "lucide-react";
import { Link } from 'react-router-dom';

// Links are placeholders — Shop/Product/Cart pages come later
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      {/* Pill container */}
      <nav
        className="
          flex w-full max-w-5xl items-center justify-between
          rounded-full border border-white/40 bg-white/35
          px-5 py-3 shadow-lg backdrop-blur-xl
        "
      >
        {/* Logo */}
        <a href="/" className="shrink-0">
          <Logo />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-sm text-cocoa/80 transition hover:text-cocoa"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side: CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="/shop"
            className="hidden rounded-full bg-cocoa px-5 py-2 text-sm font-medium text-seashell transition hover:bg-cocoa/90 md:inline-block"
          >
            Shop now
          </a>

          {/* NEW Profile Icon */}
          <button
            aria-label="Profile"
            className="hidden items-center justify-center rounded-full border border-white/40 bg-white/35 p-2 text-cocoa shadow-sm backdrop-blur-xl transition hover:bg-white/50 md:flex"
          >
            <User size={18} />
          </button>

          {/* Mobile toggle button */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="rounded-full p-2 text-cocoa transition hover:bg-white/40 md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu — a second glass pill that drops below */}
      {open && (
        <div className="absolute top-[72px] left-4 right-4 md:hidden">
          <div className="rounded-3xl border border-white/40 bg-white/35 p-4 shadow-lg backdrop-blur-xl">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-sm text-cocoa/80 transition hover:bg-white/50 hover:text-cocoa"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="/shop"
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-cocoa px-5 py-3 text-center text-sm font-medium text-seashell"
                >
                  Shop now
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
