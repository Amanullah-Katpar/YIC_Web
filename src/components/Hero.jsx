import { useEffect, useState } from "react";
import HeroPastEventImage from "../Assets/PastEventsHighlights/Pastevents13.jpeg";
function Hero() {
  const fullText =
    "A platform where young innovators collaborate, build bold ideas, and solve real-world challenges.";
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setTypedText(fullText.slice(0, index));

      if (index >= fullText.length) {
        clearInterval(timer);
      }
    }, 28); // typing speed (smaller = faster)

    return () => clearInterval(timer);
  }, []);

  const heroImage = HeroPastEventImage;

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-green-100"
    >
      {/* 🔥 Background decorative blobs */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-green-300/30 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute right-0 top-32 h-64 w-64 rounded-full bg-green-200/40 blur-3xl animate-pulse delay-200" />

      {/* ✨ Subtle grid pattern */}
      {/* <div className="animated-grid absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:40px_40px]" /> */}
      <div className="animated-grid absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]" />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-8">
        
        {/* 🔤 Text Section */}
        <div>
          <h1 className="animate-fadeUp text-4xl font-extrabold leading-tight text-emerald-900 md:text-6xl">
            Youth Innovation Challenge{" "}
            <span className="text-emerald-900">
              (YIC)
            </span>
          </h1>

          <p className="animate-fadeUp delay-200 mt-6 max-w-xl text-lg leading-relaxed text-emerald-700">
            {typedText}
            <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-emerald-700 align-middle" />
          </p>

          <button
            type="button"
            className="animate-fadeUp delay-400 mt-8 rounded-lg bg-emerald-700 px-7 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-emerald-800 hover:shadow-[0_10px_30px_rgba(6,95,70,0.45)]"
          >
            Join Us
          </button>
        </div>

        {/* 🖼️ Image Section */}
        <div className="group relative animate-float">
          {/* Glow behind image */}
          <div className="absolute inset-0 rounded-2xl bg-green-300/20 blur-2xl transition-all duration-500 group-hover:blur-3xl" />

          <div className="relative overflow-hidden rounded-2xl border border-green-200 bg-white p-3 shadow-xl transition-all duration-500 group-hover:shadow-2xl">
            <img
              src={heroImage}
              alt="YIC hero visual"
              className="h-[420px] w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      </div>

      {/* 🎬 Animations */}
      <style>
        {`
        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeUp {
          animation: fadeUp 0.8s ease forwards;
          opacity: 0;
        }

        .animate-fadeUp.delay-200 {
          animation-delay: 0.2s;
        }

        .animate-fadeUp.delay-400 {
          animation-delay: 0.4s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }

        .animate-float {
          animation: float 5s ease-in-out infinite;
        }







     
      `}
      </style>
    </section>
  );
}

export default Hero;