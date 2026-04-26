import { useEffect, useState } from "react";
import HeroImage from "../Assets/hero.png";

function Hero() {
  const seasonText = "Season 1";
  const [typedSeason, setTypedSeason] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setTypedSeason(seasonText.slice(0, index));

      if (index >= seasonText.length) {
        clearInterval(timer);
      }
    }, 180);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-[calc(100svh-5rem)] min-h-[560px] overflow-hidden bg-white">
      <div className="relative h-full w-full">
        <img
          src={HeroImage}
          alt="Youth Innovation Challenge participants"
          className="absolute inset-0 z-0 h-full w-full object-cover"
        />

        {/* Stronger green overlay for richer hero tone */}
        <div className="absolute inset-0 z-10 bg-[rgba(4,74,32,0.88)]" />

        <div className="relative z-20 mx-auto flex h-full w-full max-w-[1200px] items-center justify-start px-6 md:px-8">
          <div className="max-w-4xl text-left">
            <h1
              className="text-4xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl"
            >
              YOUTH INNOVATION
              <br />
              <span className="inline-flex items-baseline gap-3 sm:gap-4">
                CHALLENGE
                <span
                  className="text-[46px] font-normal normal-case leading-none tracking-[0.015em] text-[#FFD700] sm:text-[54px] md:text-[64px]"
                  style={{ fontFamily: "'Yellowtail', cursive" }}
                >
                  {typedSeason}
                  <span className="ml-1 inline-block h-[0.9em] w-[2px] animate-pulse bg-[#FFD700] align-middle" />
                </span>
              </span>
              {/* Hidden fallback text for accessibility */}
              <span className="sr-only">
                Season 1
              </span>
            </h1>

            <button
              type="button"
              className="mt-8 cursor-pointer rounded-full bg-[#FFD700] px-6 py-3 font-['Montserrat'] text-xl font-extrabold text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-500 sm:text-2xl"
            >
              APPLY NOW
            </button>
          </div>
        </div>

        {/* Two-wave bottom divider: first up curve, then down curve */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 w-full">
          <svg
            className="block h-[88px] w-full sm:h-[100px] md:h-[118px]"
            viewBox="0 0 1440 220"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="#ffffff"
              d="M0,86 C280,342 1160,-70 1440,170 L1440,220 L0,220 Z"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default Hero;