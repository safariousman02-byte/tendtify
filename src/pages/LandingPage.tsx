import ErrorBoundary from '../components/ErrorBoundary';
import Navbar from '../sections/Navbar';
import Hero from '../sections/Hero';
import LogoStrip from '../sections/LogoStrip';
import BrandPromise from '../sections/BrandPromise'; // <-- NEW IMPORT
import PromoBanner from '../sections/PromoBanner';
import WhyUs from '../sections/WhyUs';
import Testimonials from '../sections/Testimonials';
import Newsletter from '../sections/Newsletter';
import Footer from '../sections/Footer';
import HowItWorks from '../sections/HowItWorks';
import FAQ from '../sections/FAQ';
import Showcase from '../sections/Showcase';
import FinalCTA from '../sections/FinalCTA';

export default function Home() {
  return (
    <>
      <ErrorBoundary>
        <Navbar />
      </ErrorBoundary>

      <main>
        <ErrorBoundary><Hero /></ErrorBoundary>
        <ErrorBoundary><LogoStrip /></ErrorBoundary>
        <ErrorBoundary><BrandPromise /></ErrorBoundary>
        <ErrorBoundary><Showcase /></ErrorBoundary>
        <ErrorBoundary><HowItWorks /></ErrorBoundary>
        <ErrorBoundary><PromoBanner /></ErrorBoundary>
        <ErrorBoundary><WhyUs /></ErrorBoundary>
        <ErrorBoundary><FAQ /></ErrorBoundary>
        <ErrorBoundary><Testimonials /></ErrorBoundary>
        <ErrorBoundary><Newsletter /></ErrorBoundary>
        <ErrorBoundary><FinalCTA /></ErrorBoundary>
      </main>

      <ErrorBoundary>
        <Footer />
      </ErrorBoundary>
    </>
  );
}