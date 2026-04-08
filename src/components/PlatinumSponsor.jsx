import Shangrilla from "../Assets/PlatinumSponsor/shangrilla.jpeg";

function PlatinumSponsor() {
  return (
    <section id="platinum-sponsor" className="bg-green-50 px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-4">
          <h2 className="scroll-animate text-4xl font-extrabold text-emerald-900">Platinum Sponsor</h2>
          <div className="hidden h-[2px] flex-1 bg-green-700 md:block" />
        </div>
        <p className="scroll-animate mt-3 max-w-2xl text-lg text-emerald-700">
          Our premier partner enabling innovation and meaningful impact.
        </p>

        <div className="mt-10 flex justify-center">
          <article className="w-full max-w-sm rounded-2xl border border-green-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
            <img
              src={Shangrilla}
              alt="Shangrilla"
              className="mx-auto h-24 w-24 rounded-full object-cover ring-2 ring-green-100"
            />
            <h3 className="mt-5 text-xl font-bold text-emerald-900">Shangrilla</h3>
            <p className="mt-2 text-sm text-emerald-700">
              Strategic hospitality partner supporting youth leadership, innovation, and community growth.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default PlatinumSponsor;
