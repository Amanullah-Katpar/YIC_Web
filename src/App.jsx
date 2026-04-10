import { lazy, Suspense, useEffect } from "react";
const Navbar = lazy(() => import("./components/Navbar"));
const Hero = lazy(() => import("./components/Hero"));
// import About from "./components/About";
const Events = lazy(() => import("./components/Events"));
const Projects = lazy(() => import("./components/Projects"));
const Competition = lazy(() => import("./components/Competition"));
const Categories = lazy(() => import("./components/Categories"));
const CoreTeam = lazy(() => import("./components/CoreTeam"));
const OperationalTeam = lazy(() => import("./components/OperationalTeam"));
const Developers = lazy(() => import("./components/Developers"));
const ExecutivePartners = lazy(() => import("./components/ExecutivePartners"));
const SupportingPartners = lazy(() => import("./components/SupportingPartners"));
const TechnicalPartners = lazy(() => import("./components/TechnicalPartners"));
const PlatinumSponsor = lazy(() => import("./components/PlatinumSponsor"));
const PartnerUniversities = lazy(() => import("./components/PartnerUniversities"));
const Footer = lazy(() => import("./components/Footer"));

function PageLoader() {
  return (
    // <div className="flex min-h-[120px] items-center justify-center text-emerald-700">
    //   Loading...
    // </div>
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      {/* Spinner */}
      <div className="w-10 h-10 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
      {/* Text */}
      <p className="mt-4 text-emerald-700 font-medium tracking-wide animate-pulse">
        Loading YIC...
      </p>
    </div>
  );
}

function App() {
  useEffect(() => {
    // Add "section-visible" when each section enters viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    // Helper: observe newly mounted lazy sections once.
    function observeSections() {
      const sections = document.querySelectorAll("section[id]");
      sections.forEach((section) => {
        if (!section.dataset.observed) {
          observer.observe(section);
          section.dataset.observed = "true";
        }
      });
    }

    observeSections();

    // Lazy components mount later, so watch DOM updates too.
    const domWatcher = new MutationObserver(() => {
      observeSections();
    });
    domWatcher.observe(document.body, { childList: true, subtree: true });

    return () => {
      domWatcher.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-emerald-900">
      {/* Sticky navbar with dropdowns and mobile menu */}
      <Suspense fallback={<PageLoader />}>
        <Navbar />
      </Suspense>

      {/* Main page content in required order */}
      <main>
        <Suspense fallback={<PageLoader />}>
          <Hero />
          {/* <About /> */}
          <Events />
          <Projects />
          <Competition />
          <Categories />
          <CoreTeam />
          <OperationalTeam />
          <Developers />
          <ExecutivePartners />
          <SupportingPartners />
          <TechnicalPartners />
          <PlatinumSponsor />
          <PartnerUniversities />
        </Suspense>
      </main>
      <Suspense fallback={<PageLoader />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
