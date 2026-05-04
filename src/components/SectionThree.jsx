import Herothree from "../Assets/Herothree.png";

function SectionThree() {
  return (
    <section id="youth-fellowship" className="-mt-4 overflow-hidden bg-white px-6 pb-12 pt-0 md:-mt-5 md:px-8 md:pb-14 md:pt-1">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-6 lg:grid-cols-2">
        <div className="flex justify-center lg:justify-start">
          <img
            src={Herothree}
            alt="Students collaborating on laptop"
            className="w-full max-w-[620px] object-contain"
          />
        </div>

        <div className="pb-2 text-center lg:text-right">
          <h2 className="text-4xl font-black uppercase leading-[1.03] tracking-tight text-emerald-900 md:text-5xl">
            Youth Innovation
            <br />
            Fellowship Programme
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-700 md:text-[18px] lg:ml-auto">
            The Youth Innovation Fellowship Programme (YIFP) is an initiative designed to empower young
            innovators by providing mentorship, training, and resources to help youth develop creative
            solutions to social, technological, and economic challenges.
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-700 md:text-[18px] lg:ml-auto">
            Through this fellowship, participants gain exposure to industry experts, networking
            opportunities, and potential funding support. It aims to build a generation of changemakers
            across Pakistan who can drive innovation and sustainable development.
          </p>

          <button
            type="button"
            className="mt-8 cursor-pointer rounded-full bg-[#FFD700] px-8 py-3 text-xl font-extrabold uppercase text-zinc-900 transition-all duration-300 hover:scale-105 hover:bg-yellow-500"
          >
            Youth Innovation Fellow
          </button>
        </div>
      </div>
    </section>
  );
}

export default SectionThree;
