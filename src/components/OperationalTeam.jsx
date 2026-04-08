import AbdulQadeer from "../Assets/OperationalTeam/AbdulQadeer.jpeg";
import HadeeqaTariq from "../Assets/OperationalTeam/HadeeqaTariq.jpeg";
import HuzaifaAkhlaq from "../Assets/OperationalTeam/HuzaifaAkhlaq.jpeg";
import UmmeyHabiba from "../Assets/OperationalTeam/UmmeyHabiba.jpeg";
import UribaRana from "../Assets/OperationalTeam/UribaRana.jpeg";
import WaseemAbbas from "../Assets/OperationalTeam/WaseemAbbas.jpeg";

function OperationalTeam() {
  // Placeholder names and designations for now.
  const members = [
    { name: "Abdul Qadeer", designation: "Social Media Manager, Youth Innovation Challenge | Youth Innovation Fellow", image: AbdulQadeer },
    { name: "Ummey Habiba", designation: "Manager Graphics & Designing | Youth Innovation Fellow", image: UmmeyHabiba },
    { name: "Uriba Rana", designation: " Volunteer Engagement Lead, Youth Innovation Challenge | Youth Innovation Fellow.", image: UribaRana },
    { name: "Waseem Abbas", designation: "Event Manager & Joint Volunteer Lead, Youth Innovation Challenge | Youth Innovation Fellow", image: WaseemAbbas },
    { name: "Huzaifa Akhlaq ", designation: "Media Manager, Youth Innovation Challenge | Youth Innovation Fellow", image: HuzaifaAkhlaq },
    { name: "Hadeeqa Tariq ", designation: " Marketing Lead, Youth Innovation Challenge | Youth Innovation Fellow", image: HadeeqaTariq },
  ];

  return (
    <section id="operational-team" className="bg-green-50 px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-4">
          <h2 className="text-4xl font-extrabold text-emerald-900">Operational Team</h2>
          <div className="hidden h-[2px] flex-1 bg-green-700 md:block" />
        </div>
        <p className="mt-3 max-w-2xl text-lg text-emerald-700">
          Meet the operational team ensuring smooth execution across all YIC programs.
        </p>

        {/* Apple-style minimalist member grid with circular portraits */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {members.map((member) => (
            <article key={member.name} className="group text-center">
              <div className="mx-auto relative h-40 w-40">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-40 w-40 rounded-full object-cover transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg"
                />
                {/* Subtle green overlay ring on hover */}
                <div className="absolute inset-0 rounded-full ring-0 ring-green-300/70 transition-all duration-300 group-hover:ring-4" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-emerald-900">{member.name}</h3>
              <p className="mt-1 text-sm text-emerald-700">{member.designation}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OperationalTeam;
