// src/sections/home/HomeNewsletter.tsx
import { useState } from 'react';

export default function HomeNewsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section className="mt-20">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/50 bg-white/30 p-8 shadow-lg backdrop-blur-xl sm:p-12 md:p-16">
        
        {/* Subtle gradient blob */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-peach/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-vermilion/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-xl text-center">
          <h2 className="font-serif text-3xl text-cocoa sm:text-4xl">
            Join the inner circle.
          </h2>
          <p className="mt-3 text-sm text-cocoa/60">
            Subscribe for early access to new drops, exclusive sales, and styling tips.
          </p>

          {submitted ? (
            <div className="mt-8 rounded-full bg-cocoa/5 py-3 text-sm font-medium text-cocoa">
              Thanks for subscribing! Check your inbox. ✨
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-full border border-white/60 bg-white/60 px-6 py-3.5 text-sm text-cocoa placeholder-cocoa/50 outline-none transition focus:bg-white"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-cocoa px-8 py-3.5 text-sm font-medium text-seashell transition hover:bg-cocoa/90"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}