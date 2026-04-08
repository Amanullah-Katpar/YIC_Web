function Projects() {
  // Beginner-friendly project data.
  const projects = [
    {
      title: "Smart Campus Assistant",
      description: "An AI-powered web app that helps students discover events and useful campus resources.",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Eco Tracker",
      description: "A sustainability dashboard that tracks waste, energy usage, and green initiatives.",
      image:
        "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Skill Bridge",
      description: "A platform connecting youth with mentorship, internships, and career opportunities.",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <section id="projects" className="min-h-[70vh] bg-green-50 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="flex items-center gap-4">
          <h2 className="scroll-animate text-4xl font-extrabold text-emerald-900">Our Projects</h2>
          <div className="hidden h-[2px] flex-1 bg-green-700 md:block" />
        </div>
        <p className="scroll-animate mt-3 text-lg text-emerald-700">
          Innovative products and initiatives designed to create meaningful impact.
        </p>

        {/* Responsive grid: 1 column mobile, 2 tablet, 3 desktop */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Top visual section with gradient and zoom on hover */}
              <div className="relative h-40 overflow-hidden bg-gradient-to-r from-green-200 to-green-400">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-all duration-300 ease-in-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 transition-all duration-300 ease-in-out group-hover:bg-black/20" />
              </div>

              <div className="p-6">
                <h3 className="scroll-animate text-2xl font-bold text-emerald-900">{project.title}</h3>
                <p className="scroll-animate mt-3 line-clamp-2 text-base text-emerald-700">{project.description}</p>

                {/* <button
                  type="button"
                  className="scroll-animate mt-6 rounded-lg bg-green-500 px-4 py-2.5 font-semibold text-white transition-all duration-300 ease-in-out hover:scale-105 hover:bg-green-600"
                >
                  View Details
                </button> */}
                <button
            type="button"
            className="animate-fadeUp delay-400 mt-8 rounded-lg bg-emerald-700 px-7 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-emerald-800 hover:shadow-[0_10px_30px_rgba(6,95,70,0.45)]"
          >
             View Details
          </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
