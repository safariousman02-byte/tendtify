// src/sections/home/TrustStrip.tsx
import { Truck, ShieldCheck, RefreshCw, Headphones } from 'lucide-react';

const TRUST_ITEMS = [
  { icon: <Truck size={24} />, title: 'Free Express Shipping', text: 'On orders over $100' },
  { icon: <ShieldCheck size={24} />, title: 'Secure Checkout', text: '256-bit encryption' },
  { icon: <RefreshCw size={24} />, title: '30-Day Returns', text: 'No questions asked' },
  { icon: <Headphones size={24} />, title: '24/7 Support', text: 'We are always here' },
];

export default function TrustStrip() {
  return (
    <section className="mt-20 border-y border-cocoa/10 bg-white/20 py-8 backdrop-blur-sm">
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:gap-8">
        {TRUST_ITEMS.map((item, i) => (
          <div key={i} className="flex flex-col items-center text-center sm:flex-row sm:text-left gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cocoa/5 text-cocoa">
              {item.icon}
            </div>
            <div>
              <h4 className="text-sm font-medium text-cocoa">{item.title}</h4>
              <p className="text-xs text-cocoa/60">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}