import ErrorBoundary from "../components/ErrorBoundary";
import Navbar from "../sections/Navbar";

export default function Home() {
  return (
    <>
      <ErrorBoundary>
        <Navbar />
      </ErrorBoundary>

      {/* Page content placeholder — sections will be added here step by step */}
      <main className="min-h-screen bg-seashell pt-32">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-4xl font-serif text-cocoa">
            Welcome to Tendtify
          </h1>
          <p className="mt-2 text-sm text-cocoa/70">Sections coming soon…</p>
        </div>
      </main>
    </>
  );
}
