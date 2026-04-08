import PMNYC from "../Assets/TechnicalPartners/pmnyc.jpeg";
import PMYDC from "../Assets/TechnicalPartners/pmydc.jpeg";
import PMYP from "../Assets/TechnicalPartners/Pmyp.jpeg";
import PrimeMinister from "../Assets/TechnicalPartners/PrimeMinister.jpeg";

function SupportingPartners() {
  // Placeholder partner names and roles for now.
  const partners = [
    { name: "PM Youth Initiative", designation: "National Collaboration Partner", image: PMYP },
    { name: "PMNYC", designation: "Youth Engagement Partner", image: PMNYC },
    { name: "PMYDC", designation: "Program Outreach Partner", image: PMYDC },
    { name: "Prime Minister Program", designation: "Strategic Support Partner", image: PrimeMinister },
  ];

  return (
    <section id="supporting-partners" className="bg-white px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-4">
          <h2 className="scroll-animate text-4xl font-extrabold text-emerald-900">Under the Patronage of</h2>
          <div className="hidden h-[2px] flex-1 bg-green-700 md:block" />
        </div>
        <p className="scroll-animate mt-3 max-w-2xl text-lg text-emerald-700">
          Organizations supporting our mission through resources, outreach, and collaboration.
        </p>

        {/* Clean responsive grid, inspired by Notion's minimalist card style */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner) => (
            <article
              key={partner.name}
              className="rounded-2xl border border-green-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
            >
              <img
                src={partner.image}
                alt={partner.name}
                className="mx-auto h-24 w-24 rounded-full object-cover ring-2 ring-green-100"
              />
              <h3 className="mt-5 text-xl font-bold text-emerald-900">{partner.name}</h3>
              <p className="mt-2 text-sm text-emerald-700">{partner.designation}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SupportingPartners;
