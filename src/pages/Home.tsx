import ErrorBoundary from "../components/ErrorBoundary";
import Navbar from "../sections/Navbar";
import Hero from "../sections/Hero";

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
      </main>
    </>
  );
}
