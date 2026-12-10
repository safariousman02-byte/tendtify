// src/sections/home/AppFooter.tsx
import { Link } from 'react-router-dom';

const FOOTER_LINKS = [
  {
    title: 'Shop',
    links: ['New Arrivals', 'Best Sellers', 'Dresses', 'Accessories'],
  },
  {
    title: 'Help',
    links: ['Shipping & Returns', 'Size Guide', 'Track Order', 'Contact Us'],
  },
  {
    title: 'Account',
    links: ['My Profile', 'Order History', 'Saved Items', 'Settings'],
  },
];

const SOCIALS = [
  { name: 'Instagram', url: '#' },
  { name: 'TikTok', url: '#' },
  { name: 'Pinterest', url: '#' },
  { name: 'X', url: '#' },
];

export default function AppFooter() {
  return (
    <footer className="mt-20 border-t border-cocoa/10 bg-seashell">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <span className="font-serif text-2xl font-semibold tracking-tight text-cocoa">
              Tendtify
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cocoa/60">
              Timeless pieces for the modern wardrobe. Thoughtfully curated, effortlessly yours.
            </p>
            
            {/* Socials */}
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  aria-label={s.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cocoa/20 bg-white/40 text-xs font-medium text-cocoa transition hover:bg-white hover:text-vermilion"
                >
                  {s.name.charAt(0)}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h3 className="font-serif text-lg text-cocoa">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      to="#"
                      className="text-sm text-cocoa/60 transition hover:text-cocoa"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cocoa/10 pt-8 sm:flex-row">
          <p className="text-xs text-cocoa/50">
            © {new Date().getFullYear()} Tendtify. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-cocoa/50">
            <Link to="#" className="hover:text-cocoa">Privacy Policy</Link>
            <Link to="#" className="hover:text-cocoa">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}