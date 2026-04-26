import React from "react";
import mahadarif from "../Assets/CoreTeam/MahadArif.jpeg";
import waseenlaghari from "../Assets/CoreTeam/DrWaseemLaghari.jpeg";
import syedasheeza from "../Assets/CoreTeam/SyedaSheezaZahid.jpeg";
import fabiha from "../Assets/CoreTeam/FabihaZafar.jpeg";

const teamMembers = [
  {
    name: "Muhammad Mahad Arif",
    designation: "Chief Executive Officer - Youth Innovation Challenge",
    image: mahadarif,
    description: "Director and CEO Calcix International Private Limited,Geoscientist and Entrepreneur, Member Prime Minister's Youth Programme.",
  },
  {
    name: "Dr. Waseem Laghari",
    designation: "President Youth Innovation Challenge",
    image: waseenlaghari,
    description: "Founder and CEO Agri-Revolution Company, Member Prime Minister's Youth Programme.",
  },
  {
    name: "Syeda Sheeza Zahid",
    designation: "Managing Director Youth Innovation Challenge",
    image: syedasheeza,
    description: "Founder and CEO HerSahulat Private Limited, Member Prime Minister's Youth Programme.",
  },
  {
    name: "Fabiha Zafar",
    designation: "Chief Marketing Officer and Partnership Officer Youth Innovation Challenge",
    image: fabiha,
    description: "Member Prime Minister's Youth Programme.",
  },
];

const CoreTeam = () => {
  return (
    <section id="core-team" className="relative mt-4 overflow-hidden bg-white px-6 pb-14 pt-6 md:mt-6 md:px-8 md:pb-16 md:pt-8">
      {/* Dark green band background for heading area */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[280px] bg-[radial-gradient(circle_at_20%_30%,rgba(14,116,64,0.35),transparent_40%),linear-gradient(135deg,#03351f,#02461f_45%,#013316)]" />

      <div className="relative mx-auto max-w-7xl">
        <h2 className="text-center text-4xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
          Our Visionary Leaders
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="group relative h-[380px] overflow-hidden rounded-2xl shadow-[0_14px_24px_rgba(0,0,0,0.16)]"
            >
              <img
                src={member.image}
                alt={member.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Default: only image with subtle name strip */}
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/65 to-transparent px-4 py-3 text-white transition-opacity duration-300 group-hover:opacity-0">
                <h3 className="text-lg font-semibold leading-tight">{member.name}</h3>
              </div>

              {/* Hover: details slide up */}
              <div className="absolute inset-x-0 bottom-0 z-20 translate-y-full bg-black/75 p-4 text-white transition-transform duration-300 group-hover:translate-y-0">
                <h3 className="text-xl font-semibold leading-tight">{member.name}</h3>
                <p className="mt-1 text-sm font-medium leading-snug text-green-200">{member.designation}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-100">{member.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreTeam;