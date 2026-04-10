// import YasirFyp from "../Assets/Developers/YasirFyp.jpeg";
import YasirFypp from "../Assets/Developers/YasirFypp.png";
import SamraBackend from "../Assets/Developers/samrabackend.jpeg";
import HarrisFrontend from "../Assets/Developers/Harrisfrontend.jpeg";

function DeveloperCard({ developer }) {
  return (
    <article className="scroll-animate rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-lg">
      <img
        src={developer.image}
        alt={`${developer.name} profile`}
        className="h-64 w-full rounded-xl object-cover"
      />
      <h3 className="mt-4 text-2xl font-bold text-emerald-900">{developer.name}</h3>
      <p className="mt-1 text-sm font-medium text-emerald-700">{developer.role}</p>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">{developer.bio}</p>
    </article>
  );
}

function Developers() {
  // Keep data simple so adding/removing developers is easy.
  const developers = [
    {
      name: "Yasir Ali Shah",
      role: "Frontend Developer",
      bio: "Leads the frontend team, designing responsive and intuitive interfaces with a focus on accessibility and performance",
      image: YasirFypp,
    },
    {
      name: "Samra",
      role: "Backend Developer",
      bio: "Builds and maintains backend services, APIs, and system integrations for reliable product delivery.",
      image: SamraBackend,
    },
    {
      name: "Harris",
      role: "Frontend Developer",
      bio: "Creates modern UI components and improves user experience with clean, responsive frontend implementation.",
      image: HarrisFrontend,
    },
  ];

  return (
    <section id="developers" className="bg-white px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-4">
          <h2 className="scroll-animate text-4xl font-extrabold text-emerald-900">Developers</h2>
          <div className="hidden h-[2px] flex-1 bg-green-700 md:block" />
        </div>
        <p className="scroll-animate mt-3 max-w-2xl text-lg text-emerald-700">
          Meet the team building and improving the YIC digital experience.
        </p>

        {/* Apple-inspired clean profile grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {developers.map((developer) => (
            <DeveloperCard key={developer.name} developer={developer} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Developers;
