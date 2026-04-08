// function Hero() {
//   // Placeholder image for the visual side.
//   const heroImage =
//     "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80";

//   return (
//     <section id="about" className="relative overflow-hidden bg-gradient-to-br from-green-100 to-white">
//       {/* Decorative blurred circles */}
//       <div className="pointer-events-none absolute -left-24 top-12 h-56 w-56 rounded-full bg-green-300/40 blur-3xl" />
//       <div className="pointer-events-none absolute right-10 top-24 h-40 w-40 rounded-full bg-green-200/50 blur-3xl motion-safe:animate-pulse" />

//       <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-8">
//         {/* Text side */}
//         <div className="animate-fade-in-up">
//           <h1 className="text-4xl font-extrabold leading-tight text-emerald-900 md:text-6xl">
//             Youth Innovation Challenge{" "}
//             <span className="bg-gradient-to-r from-green-500 to-emerald-700 bg-clip-text text-transparent">
//               (YIC)
//             </span>
//           </h1>
//           <p className="mt-6 max-w-xl text-lg leading-relaxed text-emerald-700">
//             A platform where young innovators collaborate, build bold ideas, and solve real-world challenges.
//           </p>
//           <button
//             type="button"
//             className="mt-8 rounded-lg bg-green-500 px-7 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-green-600 hover:shadow-[0_0_20px_rgba(34,197,94,0.45)]"
//           >
//             Join Us
//           </button>
//         </div>

//         {/* Visual side */}
//         <div className="animate-float rounded-2xl border border-green-200 bg-white p-3 shadow-xl">
//           <img src={heroImage} alt="YIC hero visual" className="h-[420px] w-full rounded-xl object-cover" />
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Hero;




function Hero() {
  const heroImage =
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80";

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-green-100"
    >
      {/* 🔥 Background decorative blobs */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-green-300/30 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute right-0 top-32 h-64 w-64 rounded-full bg-green-200/40 blur-3xl animate-pulse delay-200" />

      {/* ✨ Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-8">
        
        {/* 🔤 Text Section */}
        <div>
          <h1 className="animate-fadeUp text-4xl font-extrabold leading-tight text-emerald-900 md:text-6xl">
            Youth Innovation Challenge{" "}
            <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-green-700 bg-clip-text text-transparent">
              (YIC)
            </span>
          </h1>

          <p className="animate-fadeUp delay-200 mt-6 max-w-xl text-lg leading-relaxed text-emerald-700">
            A platform where young innovators collaborate, build bold ideas, and
            solve real-world challenges.
          </p>

          <button
            type="button"
            className="animate-fadeUp delay-400 mt-8 rounded-lg bg-green-500 px-7 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-green-600 hover:shadow-[0_10px_30px_rgba(34,197,94,0.6)]"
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