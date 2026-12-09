// src/sections/Navbar/Navbar.tsx
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "../../components/Logo";
import { Link } from "react-router-dom";

// These are now anchor links that scroll to sections on the Landing Page
const NAV_LINKS = [
  { label: "Our Promise", href: "#promise" },
  { label: "The Showcase", href: "#showcase" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav className="flex w-full max-w-5xl items-center justify-between rounded-full border border-white/40 bg-white/35 px-5 py-3 shadow-lg backdrop-blur-xl">
        
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <Logo />
        </Link>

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

        {/* Right side: Sign In + mobile toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/signin"
            className="hidden rounded-full bg-cocoa px-5 py-2 text-sm font-medium text-seashell transition hover:bg-cocoa/90 md:inline-block"
          >
            Sign In
          </Link>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-full p-2 text-cocoa transition hover:bg-white/40 md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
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
                <Link
                  to="/signin"
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-cocoa px-5 py-3 text-center text-sm font-medium text-seashell"
                >
                  Sign In
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}