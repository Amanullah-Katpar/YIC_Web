import { useEffect, useState } from "react";
import Herotwo from "../Assets/Herotwo.png";
import YICLogo from "../Assets/YIC_logo.png";

const aboutSteps = [
  { title: "OPEN THE\nAPPLICATION FORM", offset: "mt-9 md:mt-12", step: "1." },
  { title: "FILL IN\nYOUR DETAILS", offset: "mt-14 md:mt-16", step: "2." },
  { title: "SUBMIT\nTHE FORM", offset: "mt-0", step: "3." },
  { title: "FOLLOW YIC\nSOCIAL HANDLES", offset: "mt-14 md:mt-16", step: "4." },
];

function About() {
  const [isMobileView, setIsMobileView] = useState(false);

  useEffect(() => {
    function onResize() {
      setIsMobileView(window.innerWidth < 1024);
    }

    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <section id="about-us" className="overflow-hidden bg-white px-6 pb-16 pt-10 md:px-8 md:pb-20 md:pt-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-black uppercase tracking-tight text-emerald-900 md:text-5xl">
              About Us
            </h2>
            <p className="mt-6 max-w-xl text-justify text-base leading-relaxed text-zinc-700 md:text-[19px]">
              Youth Innovation Challenge 2026 (YIC) is where ideas ignite and young visionaries rise. We
              empower passionate minds to dream big, think bold, and turn innovation into impact - providing
              a stage to showcase ideas, gain mentorship, and unlock funding opportunities.
            </p>
            <p className="mt-7 max-w-xl text-justify text-base leading-relaxed text-zinc-700 md:text-[19px]">
              At YIC, we do not just run a competition - we spark a movement of future leaders shaping
              tomorrow.
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            <img src={Herotwo} alt="YIC on laptop screen" className="w-full max-w-[640px] object-contain" />
          </div>
        </div>

        <div className="relative mt-6 pb-4 md:mt-8">
          {!isMobileView && (
            <svg
              className="about-wave-line pointer-events-none absolute left-0 top-12 h-28 w-full lg:h-32"
              viewBox="0 0 1200 180"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0,30 C120,150 290,168 520,90 C710,20 900,30 1080,78 C1145,98 1175,112 1200,128"
                fill="none"
                stroke="#d9c700"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          )}

          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4">
            {aboutSteps.map((step) => (
              <div key={step.title} className={`flex flex-col items-center text-center ${step.offset}`}>
                <div className="flex h-28 w-28 items-center justify-center rounded-full border-[5px] border-[#d9c700] bg-emerald-950 shadow-md md:h-32 md:w-32">
                  <img src={YICLogo} alt="YIC step icon" className="h-16 w-16 object-contain md:h-20 md:w-20" />
                </div>
                <p className="mt-4 whitespace-pre-line text-[14px] font-semibold uppercase leading-[1.35] tracking-[0.04em] text-zinc-800 md:text-[16px]">
                  {step.step} {step.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
