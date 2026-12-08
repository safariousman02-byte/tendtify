// src/layouts/AuthLayout.tsx
import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12">
      {/* Moving Background Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-lux-gradient bg-[length:200%_200%] animate-gradient-pan opacity-30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-seashell/60"
      />

      {/* Glass Card Container */}
      <div className="w-full max-w-md rounded-[2.5rem] border border-white/40 bg-white/35 p-8 shadow-lg backdrop-blur-xl sm:p-10">
        
        {/* Header */}
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/" className="mb-6 inline-block transition hover:opacity-80">
            <Logo />
          </Link>
          <h1 className="font-serif text-3xl text-cocoa">Welcome back</h1>
          <p className="mt-2 text-sm text-cocoa/70">
            Sign in to continue to your account.
          </p>
        </div>

        {/* Form Content */}
        {children}

        {/* Footer Link */}
        <div className="mt-8 text-center text-sm text-cocoa/70">
          Don't have an account?{' '}
          <Link to="/signup" className="font-medium text-cocoa underline-offset-4 hover:underline">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}