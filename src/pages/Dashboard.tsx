// src/pages/Dashboard.tsx
import AppLayout from '../layouts/AppLayout';
import ShowcaseHero from '../sections/home/ShowcaseHero';
import { useAuth } from '../features/auth/context';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <AppLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Welcome Header */}
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h1 className="font-serif text-3xl text-cocoa sm:text-4xl">
              Welcome back, {user?.firstName || 'User'}.
            </h1>
            <p className="mt-1 text-sm text-cocoa/60">
              Discover new arrivals and curated pieces for your wardrobe.
            </p>
          </div>
        </div>

        {/* Showcase Hero */}
        <ShowcaseHero />

        {/* Placeholder for the next sections */}
        <div className="mt-12 rounded-3xl border border-white/40 bg-white/30 p-8 text-center backdrop-blur-md">
          <p className="text-cocoa/60">
            Promo Tiles, Categories, and Product sections will go here next.
          </p>
        </div>

      </div>
    </AppLayout>
  );
}