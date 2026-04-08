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
    <section id="core-team" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-4">
          <h2 className="scroll-animate text-4xl font-extrabold text-emerald-900">Core Team</h2>
          <div className="hidden h-[2px] flex-1 bg-green-700 md:block" />
        </div>
        <p className="scroll-animate mt-3 max-w-2xl text-lg text-emerald-700">
          Meet the leadership team shaping strategy, partnerships, and execution at YIC.
        </p>

        {/* 4 cards in one row on desktop, responsive on smaller screens */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="group relative h-96 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:shadow-xl"
            >
              {/* Image with slight zoom on hover */}
              <img
                src={member.image}
                alt={member.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Default name + designation visible at bottom */}
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/75 to-transparent px-4 py-4 text-white transition-opacity duration-300 group-hover:opacity-0">
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-sm">{member.designation}</p>
              </div>

              {/* Hover overlay covers around 60% of image and slides up */}
              <div className="absolute inset-x-0 bottom-0 z-20 h-3/5 translate-y-full bg-black/75 p-4 text-white transition-transform duration-300 group-hover:translate-y-0">
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="mt-1 text-sm font-medium text-green-200">{member.designation}</p>
                <p className="mt-3 text-sm leading-relaxed">{member.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreTeam;