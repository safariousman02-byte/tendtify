import ErrorBoundary from "../components/ErrorBoundary";
import Navbar from "../sections/Navbar";
import Hero from "../sections/Hero";
import LogoStrip from "../sections/LogoStrip";
import Categories from "../sections/Categories";
import FeaturedProducts from "../sections/FeaturedProducts";
import PromoBanner from "../sections/PromoBanner";
import WhyUs from "../sections/WhyUs";
import Testimonials from "../sections/Testimonials";
import Newsletter from "../sections/Newsletter";
import Footer from "../sections/Footer";

export default function Home() {
  return (
    <>
      <ErrorBoundary>
        <Navbar />
      </ErrorBoundary>

      <main>
        <ErrorBoundary>
          <Hero />
        </ErrorBoundary>
        <ErrorBoundary>
          <LogoStrip />
        </ErrorBoundary>
        <ErrorBoundary>
          <Categories />
        </ErrorBoundary>
        <ErrorBoundary>
          <FeaturedProducts />
        </ErrorBoundary>
        <ErrorBoundary>
          <PromoBanner />
        </ErrorBoundary>
        <ErrorBoundary>
          <WhyUs />
        </ErrorBoundary>
        <ErrorBoundary>
          <Testimonials />
        </ErrorBoundary>
        <ErrorBoundary>
          <Newsletter />
        </ErrorBoundary>
      </main>

      <ErrorBoundary>
        <Footer />
      </ErrorBoundary>
    </>
  );
}
