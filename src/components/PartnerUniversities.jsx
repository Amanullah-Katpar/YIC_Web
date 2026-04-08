import { useEffect, useRef, useState } from "react";
import IBA from "../Assets/Universities/IBA.jpeg";
import IbaCed from "../Assets/Universities/IbaCed.jpeg";
import SirSyedUni from "../Assets/Universities/SirSyedUni.jpeg";
import SohailUni from "../Assets/Universities/SohailUni.jpeg";
import ORIC from "../Assets/Universities/ORIC.jpeg";
import Hamdard from "../Assets/Universities/Hamdard.jpeg";
import BaqaiMedical from "../Assets/Universities/baqaiMedical.jpeg";

function LogoMarquee({ logos }) {
  // Duplicate logos once for seamless infinite loop.
  const loopLogos = [...logos, ...logos];
  const trackRef = useRef(null);
  const animationFrameRef = useRef(null);
  const offsetRef = useRef(0);
  const speedRef = useRef(0.7); // default scroll speed
  const targetSpeedRef = useRef(0.7);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    targetSpeedRef.current = isHovered ? 0.35 : 0.7; // slow down smoothly on hover
  }, [isHovered]);

  useEffect(() => {
    function animate() {
      const track = trackRef.current;
      if (!track) {
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }

      // Smoothly move current speed toward target speed (no restart/jump).
      speedRef.current += (targetSpeedRef.current - speedRef.current) * 0.08;
      offsetRef.current -= speedRef.current;

      const singleSetWidth = track.scrollWidth / 2;
      if (Math.abs(offsetRef.current) >= singleSetWidth) {
        offsetRef.current += singleSetWidth;
      }

      track.style.transform = `translateX(${offsetRef.current}px)`;
      animationFrameRef.current = requestAnimationFrame(animate);
    }

    animationFrameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameRef.current);
  }, []);

  return (
    <div
      className="overflow-hidden rounded-2xl border border-green-200 bg-white/80 px-4 py-6"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div ref={trackRef} className="flex w-max items-center gap-10 will-change-transform">
        {loopLogos.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="flex h-[70px] w-[150px] shrink-0 items-center justify-center"
          >
            <img
              src={logo.src}
              alt={`${logo.name} logo`}
              className="h-[70px] w-auto rounded-md object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function PartnerUniversities() {
  const universityLogos = [
    { name: "IBA", src: IBA },
    { name: "IBA CED", src: IbaCed },
    { name: "Sir Syed University", src: SirSyedUni },
    { name: "Sohail University", src: SohailUni },
    { name: "ORIC", src: ORIC },
    { name: "Hamdard University", src: Hamdard },
    { name: "Baqai Medical University", src: BaqaiMedical },
  ];

  return (
    <section id="partner-universities" className="bg-white px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-4">
          <h2 className="scroll-animate text-4xl font-extrabold text-emerald-900">Partner Universities</h2>
          <div className="hidden h-[2px] flex-1 bg-green-700 md:block" />
        </div>
        <p className="scroll-animate mt-3 max-w-2xl text-lg text-emerald-700">
          Partner institutions powering innovation and student-led impact.
        </p>

        <div className="mt-8">
          <LogoMarquee logos={universityLogos} />
        </div>
      </div>
    </section>
  );
}

export default PartnerUniversities;
