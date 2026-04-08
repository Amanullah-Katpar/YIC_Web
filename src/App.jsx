import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
// import About from "./components/About";
import Events from "./components/Events";
import Projects from "./components/Projects";
import Competition from "./components/Competition";
import Categories from "./components/Categories";
import CoreTeam from "./components/CoreTeam";
import OperationalTeam from "./components/OperationalTeam";
import Developers from "./components/Developers";
import ExecutivePartners from "./components/ExecutivePartners";
import SupportingPartners from "./components/SupportingPartners";
import PlatinumSponsor from "./components/PlatinumSponsor";
import PartnerUniversities from "./components/PartnerUniversities";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    // Add "section-visible" when each section enters viewport.
    const sections = document.querySelectorAll("section[id]");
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

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-green-50 text-emerald-900">
      {/* Sticky navbar with dropdowns and mobile menu */}
      <Navbar />

      {/* Main page content in required order */}
      <main>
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
        <PlatinumSponsor />
        <PartnerUniversities />
      </main>
      <Footer />
    </div>
  );
}

export default App;
