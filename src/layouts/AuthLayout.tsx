// src/layouts/AuthLayout.tsx
import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';

const AUTH_IMAGE = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2000&auto=format&fit=crop';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-seashell p-2 sm:p-4">
      <div className="relative flex min-h-[calc(100vh-1rem)] sm:min-h-[calc(100vh-2rem)] w-full overflow-hidden rounded-[2rem] shadow-2xl">
        
        {/* 1. The Full Background Image */}
        <img 
          src={AUTH_IMAGE} 
          alt="Fashion" 
          className="absolute inset-0 h-full w-full object-cover object-top" 
        />
        
        {/* 2. The Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

        {/* 3. Help • EN (Now in the top right corner) */}
        <div className="absolute top-6 right-8 z-20 flex gap-2 text-sm font-medium text-white/90">
          <a href="#" className="hover:text-white hover:underline">Help</a>
          <span>•</span>
          <a href="#" className="hover:text-white hover:underline">EN</a>
        </div>

        {/* 4. Content Container */}
        <div className="relative z-10 flex w-full flex-col justify-between p-6 sm:p-12 lg:flex-row lg:p-16">
          
          {/* LEFT SIDE: Branding & Text */}
          <div className="flex w-full flex-col justify-between lg:w-1/2">
            <Link to="/" className="inline-block transition hover:opacity-80">
              <span className="font-serif text-2xl font-semibold tracking-tight text-white">
                Tendtify
              </span>
            </Link>
            
            <div className="mt-20 lg:mt-0 lg:mb-12">
              <h2 className="font-serif text-5xl leading-tight text-white mb-4 sm:text-6xl">
                Join the world <br/> of <span className="italic text-peach">Tendtify</span>
              </h2>
              <p className="max-w-md text-sm text-white/80 sm:text-base">
                Curated collections, tailored for the modern lifestyle.
              </p>
            </div>
          </div>

          {/* RIGHT SIDE: The Glass Form */}
          <div className="mt-12 flex w-full items-center justify-center lg:mt-0 lg:w-1/2 lg:justify-end">
            <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
              {children}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}