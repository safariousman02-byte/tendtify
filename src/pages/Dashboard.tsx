// src/pages/Dashboard.tsx
import AppLayout from '../layouts/AppLayout';
import ShowcaseHero from '../sections/home/ShowcaseHero';
import PromoTiles from '../sections/home/PromoTiles';
import Categories from '../sections/home/Categories';
import NewArrivals from '../sections/home/NewArrivals';
import Trending from '../sections/home/Trending';
import Banners from '../sections/home/Banners';
import TrustStrip from '../sections/home/TrustStrip'; // <-- NEW
import BrandRow from '../sections/home/BrandRow'; // <-- NEW
import HomeNewsletter from '../sections/home/HomeNewsletter'; // <-- NEW
import { useAuth } from '../features/auth/context';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <AppLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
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

        <ShowcaseHero />
        <PromoTiles />
        <Categories />
        <NewArrivals />
        <Trending />
        <Banners />
        
        {/* NEW SECTIONS */}
        <TrustStrip />
        <BrandRow />
        <HomeNewsletter />

      </div>
    </AppLayout>
  );
}