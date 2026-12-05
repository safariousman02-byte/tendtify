import { useState, type FormEvent } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // Simulate a quick success state
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section id="newsletter" className="bg-seashell py-16">
      <div className="mx-auto max-w-4xl px-4">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/40 bg-white/35 p-8 shadow-lg backdrop-blur-xl sm:p-14">
          {/* Slow moving gradient in the background */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-lux-gradient bg-[length:200%_200%] animate-gradient-pan opacity-25"
          />

          <div className="text-center">
            <p className="text-[11px] uppercase tracking-[0.3em] text-cocoa/60">
              Stay in the loop
            </p>
            <h2 className="mt-3 font-serif text-3xl text-cocoa sm:text-4xl">
              Join the Tendtify list
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-cocoa/70">
              Early access to new drops, styling tips, and a 20% welcome code.
              No spam, ever.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-white/50 bg-white/40 px-6 py-4 text-sm font-medium text-cocoa shadow-sm">
                Thank you! Check your inbox for your welcome code. ✨
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-full border border-white/50 bg-white/50 px-6 py-3 text-sm text-cocoa placeholder-cocoa/50 outline-none transition focus:border-cocoa/30 focus:bg-white/70"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-cocoa px-7 py-3 text-sm font-medium text-seashell transition hover:bg-cocoa/90"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
