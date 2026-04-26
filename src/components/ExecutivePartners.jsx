import Agri from "../Assets/ExecutivePartners/Agri.jpeg";
import Calcix from "../Assets/ExecutivePartners/Calcix.jpeg";
import HerSahulat from "../Assets/ExecutivePartners/herSahulat.jpeg";
import GiftCaro from "../Assets/ExecutivePartners/giftCaro.jpeg";

function ExecutivePartners() {
  // Simple partner data so beginners can edit names/designations quickly.
  const partners = [
    { name: "Agri-Revolution", designation: "Strategic Innovation Partner", image: Agri },
    { name: "Calcix International", designation: "Technology & Growth Partner", image: Calcix },
    { name: "HerSahulat", designation: "Inclusion & Community Partner", image: HerSahulat },
    { name: "Gift Caro", designation: "Program Support Partner", image: GiftCaro },
  ];

  return (
    <section id="executive-partners" className="mt-4 bg-green-50 px-6 py-20 md:mt-6 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-4">
          <h2 className="scroll-animate text-4xl font-extrabold text-emerald-900">Executive Partners</h2>
          <div className="hidden h-[2px] flex-1 bg-green-700 md:block" />
        </div>
        <p className="scroll-animate mt-3 max-w-2xl text-lg text-emerald-700">
          Trusted organizations helping us scale impact through strategy, technology, and collaboration.
        </p>

        {/* Notion-inspired minimalist partner grid */}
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

export default ExecutivePartners;
