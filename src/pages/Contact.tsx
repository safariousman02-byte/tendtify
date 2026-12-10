// src/pages/Contact.tsx
import ErrorBoundary from '../components/ErrorBoundary';
import Navbar from '../sections/Navbar';
import Footer from '../sections/Footer';

export default function Contact() {
  return (
    <>
      <ErrorBoundary><Navbar /></ErrorBoundary>

      <main className="min-h-screen bg-seashell pt-32 pb-20">
        <div className="mx-auto max-w-4xl px-4">
          
          <div className="mb-12 text-center">
            <p className="text-[11px] uppercase tracking-[0.3em] text-cocoa/50">Get in touch</p>
            <h1 className="mt-3 font-serif text-4xl text-cocoa sm:text-5xl">Contact Us</h1>
            <p className="mt-4 text-cocoa/70 max-w-lg mx-auto">
              Have a question about an order, a product, or just want to say hello? 
              Fill out the form below and our team will get back to you within 24 hours.
            </p>
          </div>

          <div className="mx-auto max-w-2xl rounded-[2.5rem] border border-white/40 bg-white/35 p-8 shadow-lg backdrop-blur-xl sm:p-12">
            <form className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-cocoa">First Name</label>
                  <input type="text" className="rounded-lg border border-white/50 bg-white/50 px-4 py-3 text-sm text-cocoa outline-none focus:bg-white/70" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-cocoa">Last Name</label>
                  <input type="text" className="rounded-lg border border-white/50 bg-white/50 px-4 py-3 text-sm text-cocoa outline-none focus:bg-white/70" />
                </div>
              </div>
              
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-cocoa">Email</label>
                <input type="email" className="rounded-lg border border-white/50 bg-white/50 px-4 py-3 text-sm text-cocoa outline-none focus:bg-white/70" />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-cocoa">Message</label>
                <textarea rows={4} className="rounded-lg border border-white/50 bg-white/50 px-4 py-3 text-sm text-cocoa outline-none focus:bg-white/70 resize-none" />
              </div>

              <button type="button" className="mt-2 rounded-full bg-cocoa px-6 py-3 text-sm font-semibold text-seashell transition hover:bg-cocoa/90">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </main>

      <ErrorBoundary><Footer /></ErrorBoundary>
    </>
  );
}