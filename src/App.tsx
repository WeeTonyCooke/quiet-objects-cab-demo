import Hero from "./components/Hero";
import BookFlow from "./components/BookFlow";
import ServicesList from "./components/ServicesList";
import FAQ from "./components/FAQ";
import RunsGallery from "./components/RunsGallery";
import StickyCTA from "./components/StickyCTA";

export default function App() {
  return (
    <>
      <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] font-sans tracking-[-0.02em]">
        <div className="lg:mx-auto lg:max-w-[72rem]">
          <Hero />
          <BookFlow />
          <ServicesList />
          <FAQ />
          <RunsGallery />
        </div>
      </main>

      <StickyCTA />
    </>
  );
}
