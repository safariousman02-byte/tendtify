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

        {/* We removed the other sections for now to focus on the top half */}
        
      </div>
    </AppLayout>
  );
}