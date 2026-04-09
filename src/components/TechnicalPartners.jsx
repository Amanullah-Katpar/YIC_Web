import PrimeMinister from "../Assets/TechnicalPartners/PrimeMinister.jpeg";

function TechnicalPartners() {
  const partners = [
    {
      name: "Prime Minister Program",
      designation: "Strategic Support Partner",
      image: PrimeMinister,
    },
  ];

  return (
    <section id="technical-partners" className="bg-white px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-4">
          <h2 className="scroll-animate text-4xl font-extrabold text-emerald-900">Technology partner of YIC</h2>
          <div className="hidden h-[2px] flex-1 bg-green-700 md:block" />
        </div>
        <p className="scroll-animate mt-3 max-w-2xl text-lg text-emerald-700">
          Technical organizations supporting our mission with innovation, infrastructure, and guidance.
        </p>

        <div className="mt-10 flex justify-center">
          {partners.map((partner) => (
            <article
              key={partner.name}
              className="w-full max-w-sm rounded-2xl border border-green-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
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

export default TechnicalPartners;
