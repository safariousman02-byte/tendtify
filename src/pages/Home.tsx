import ErrorBoundary from "../components/ErrorBoundary";
import Navbar from "../sections/Navbar";
import Hero from "../sections/Hero";
import LogoStrip from "../sections/LogoStrip";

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
          <LogoStrip variant="images" />
        </ErrorBoundary>
        {/* ── end compare mode ── */}
      </main>
    </>
  );
}
