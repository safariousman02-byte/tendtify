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
    <section className="mt-16 mb-8">
      <div className="relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-[2rem] border border-white/60 bg-white/40 p-8 shadow-sm backdrop-blur-xl md:flex-row md:p-10">
        
        {/* Left Side: Text */}
        <div className="text-center md:text-left">
          <h2 className="font-serif text-2xl text-[#3A2318] sm:text-3xl">
            Join the World of Tendtify
          </h2>
          <p className="mt-2 text-sm text-[#3A2318]/70">
            Subscribe for early access, private collections, and style curation.
          </p>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-auto shrink-0">
          {submitted ? (
            <div className="rounded-full bg-[#3A2318]/5 px-6 py-3 text-sm font-medium text-[#3A2318]">
              Thanks for subscribing! ✨
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="relative flex w-full items-center md:w-[350px]">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-full border border-white/50 bg-white/60 py-2.5 pl-6 pr-32 text-sm text-[#3A2318] placeholder-[#3A2318]/50 shadow-inner outline-none transition focus:bg-white/90"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 rounded-full bg-[#E06A4E] px-6 text-xs font-semibold text-white transition hover:bg-[#c95a40]"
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