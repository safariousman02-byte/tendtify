import ErrorBoundary from "../components/ErrorBoundary";
import Navbar from "../sections/Navbar";
import Hero from "../sections/Hero";
import LogoStrip from "../sections/LogoStrip";
import Categories from "../sections/Categories";
import FeaturedProducts from "../sections/FeaturedProducts";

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
      </main>
    </>
  );
}
