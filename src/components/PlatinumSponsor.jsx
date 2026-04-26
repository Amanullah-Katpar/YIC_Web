import Shangrilla from "../Assets/PlatinumSponsor/shangrilla.jpeg";

function PlatinumSponsor() {
  return (
    <section id="platinum-sponsor" className="relative overflow-hidden bg-[#0a3a1a] px-6 py-10 md:px-8 md:py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(40,130,60,0.35),transparent_40%),radial-gradient(circle_at_90%_80%,rgba(22,96,42,0.3),transparent_45%)]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-[#FFD700] sm:text-4xl lg:text-5xl">
            Our Platinum
            <br />
            Sponsor
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/95 md:text-lg">
            Shangrila Foods spices up your life by offering a scrumptious range of mouth-watering sauces,
            seasonings, and other condiments. Each product by Shangrila is filled with the natural zest of
            homemade spices, sauces and seasonings that accentuate the flavor of food like no other.
          </p>

          <button
            type="button"
            className="mt-6 rounded-full bg-[#FFD700] px-7 py-2.5 text-base font-extrabold uppercase tracking-wide text-zinc-900 transition-all duration-300 hover:scale-105 hover:bg-yellow-500 md:text-lg"
          >
            Become Our Sponsor
          </button>
        </div>

        <div className="flex justify-center lg:justify-end">
          <img
            src={Shangrilla}
            alt="Shangrila - The Food Experts"
            className="w-full max-w-[360px] rounded-sm bg-white p-2 shadow-[0_14px_24px_rgba(0,0,0,0.35)] md:max-w-[400px]"
          />
        </div>
      </div>
    </section>
  );
}

export default PlatinumSponsor;
