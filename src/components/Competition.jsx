function Competition() {
  // Data for reusable program cards.
  const programs = [
    {
      title: "Competition",
      description:
        "Participate in our innovation competition to solve real-world challenges and present your ideas to experts.",
      points: ["Global Competition", "Mentorship Included", "Pitch Day Access"],
      bannerClass: "bg-gradient-to-r from-green-200 to-green-400",
      image:
        "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Youth Fellowship",
      description:
        "Join a guided fellowship journey with workshops, collaboration opportunities, and leadership development.",
      points: ["Hands-on Workshops", "Peer Collaboration", "Leadership Growth"],
      bannerClass: "bg-gradient-to-r from-green-100 to-green-300",
      image:
        "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section id="competition" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="flex items-center gap-4">
          <h2 className="scroll-animate text-4xl font-extrabold text-emerald-900">Programs</h2>
          <div className="hidden h-[2px] flex-1 bg-green-700 md:block" />
        </div>
        <p className="scroll-animate mt-3 max-w-2xl text-lg text-emerald-700">
          Explore our flagship pathways designed to empower youth innovation and leadership.
        </p>

        {/* Two-card responsive layout */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {programs.map((program) => (
            <article
              key={program.title}
              className="rounded-2xl border border-green-200 bg-white p-6 shadow-md transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl hover:ring-2 hover:ring-green-200"
            >
              {/* Top banner area */}
              <div
                className={`relative mb-6 h-32 overflow-hidden rounded-xl ${program.bannerClass}`}
              >
                <img
                  src={program.image}
                  alt={program.title}
                  className="h-full w-full object-cover transition-all duration-300 ease-in-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10" />
              </div>

              <h3 className="scroll-animate text-3xl font-bold text-emerald-900">{program.title}</h3>
              <p className="scroll-animate mt-3 text-lg leading-relaxed text-emerald-700">{program.description}</p>

              {/* Optional bullet points */}
              <ul className="mt-5 space-y-2">
                {program.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-base text-emerald-800">
                    <span className="text-green-500">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* <button
                type="button"
                className="scroll-animate mt-6 rounded-lg bg-green-500 px-4 py-2 font-semibold text-white transition-all duration-300 ease-in-out hover:scale-105 hover:bg-green-600 hover:shadow-md"
              >
                Learn More
              </button> */}
              <button
            type="button"
            className="animate-fadeUp delay-400 mt-8 rounded-lg bg-emerald-700 px-7 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-emerald-800 hover:shadow-[0_10px_30px_rgba(6,95,70,0.45)]"
          >
             Learn More
          </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Competition;
