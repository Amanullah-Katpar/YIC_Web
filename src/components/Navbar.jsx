import { useEffect, useState } from "react";
import YICLogo from "../Assets/YIC_logo.png";


const links = [
  { id: "about", label: "About" },
  { id: "events", label: "Events" },
  { id: "projects", label: "Projects" },
];

const programsLinks = [
  { id: "competition", label: "Competition" },
  { id: "categories", label: "Categories" },
];

const teamLinks = [
  { id: "core-team", label: "Core Team" },
  { id: "operational-team", label: "Operational Team" },
  { id: "developers", label: "Developers" },
];

const partnerLinks = [
  { id: "executive-partners", label: "Executive Partners" },
  { id: "supporting-partners", label: "Supporting Partners" },
  { id: "platinum-sponsor", label: "Platinum Sponsor" },
  { id: "partner-universities", label: "Partner Universities" },
];

const allSectionIds = [
  ...links.map((item) => item.id),
  ...programsLinks.map((item) => item.id),
  ...teamLinks.map((item) => item.id),
  ...partnerLinks.map((item) => item.id),
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("about");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState("");
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  // Keep active link synced with scroll position.
  useEffect(() => {
    function onScroll() {
      const scrollPosition = window.scrollY + 140;
      setIsScrolled(window.scrollY > 20);

      for (let index = allSectionIds.length - 1; index >= 0; index -= 1) {
        const sectionId = allSectionIds[index];
        const section = document.getElementById(sectionId);

        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sectionId);
          break;
        }
      }
    }

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [allSectionIds]);

  function scrollToSection(event, id) {
    event.preventDefault();
    const section = document.getElementById(id);

    if (section) {
      const offset = 90;
      const top = section.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
      setActiveSection(id);
      setIsMobileOpen(false);
      setOpenDesktopDropdown("");
    }
  }

  function navLinkClass(id) {
    return activeSection === id ? "text-green-600" : "text-emerald-800";
  }

  function isGroupActive(items) {
    return items.some((item) => item.id === activeSection);
  }

  // Reusable link with underline animation + hover scale.
  function AnimatedLink({ id, label, extraClass = "" }) {
    return (
      <a
        href={`#${id}`}
        className={
          "group relative px-2 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 hover:text-emerald-800 " +
          navLinkClass(id) +
          " " +
          extraClass
        }
        onClick={(event) => scrollToSection(event, id)}
      >
        {label}
        <span
          className={
            "absolute bottom-0 left-0 h-[2px] w-full origin-left bg-emerald-800 transition-transform duration-300 " +
            (activeSection === id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")
          }
        />
      </a>
    );
  }

  function Dropdown({ title, items, dropdownKey }) {
    const isOpen = openDesktopDropdown === dropdownKey;
    const isActive = isGroupActive(items);

    return (
      <div
        className="group relative"
        onMouseEnter={() => setOpenDesktopDropdown(dropdownKey)}
        onMouseLeave={() => setOpenDesktopDropdown("")}
      >
        <button
          type="button"
          className={
            "relative px-2 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 hover:text-emerald-800 " +
            (isActive ? "text-green-600" : "text-emerald-800")
          }
        >
          {title}
          <span
            className={
              "absolute bottom-0 left-0 h-[2px] w-full origin-left bg-emerald-800 transition-transform duration-300 " +
              (isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")
            }
          />
        </button>

        {/* Smooth fade + slide dropdown animation */}
        <div
          className={
            "absolute left-0 top-full z-20 w-72 pt-3 transition-all duration-300 " +
            (isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0")
          }
        >
          <div className="rounded-xl border border-green-200 bg-white/90 p-3 shadow-xl backdrop-blur-md">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={
                  (activeSection === item.id
                    ? "block rounded-lg bg-green-100 px-4 py-3 text-base font-semibold text-green-700"
                    : "block rounded-lg px-4 py-3 text-base font-medium text-emerald-800 transition-all duration-300 hover:bg-green-50 hover:text-green-700")
                }
                onClick={(event) => scrollToSection(event, item.id)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <header
      className={
        "sticky top-0 z-30 transition-all duration-300 " +
        (isScrolled
          ? "bg-white/60 shadow-md backdrop-blur-md"
          : "bg-transparent")
      }
    >
      {/* <div className="animated-grid absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:40px_40px]" /> */}
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-8">
        <a
          href="#about"
          onClick={(event) => scrollToSection(event, "about")}
          className="flex items-center"
        >
          <img src={YICLogo} alt="YIC logo" className="h-[120px] w-auto object-contain" />
        </a>

        <div className="hidden items-center gap-4 lg:flex">
          {links.map((item) => (
            <AnimatedLink key={item.id} id={item.id} label={item.label} />
          ))}

          <Dropdown title="Programs" items={programsLinks} dropdownKey="programs" />
          <Dropdown title="Team" items={teamLinks} dropdownKey="team" />
          <Dropdown title="Partners" items={partnerLinks} dropdownKey="partners" />
        </div>

        {/* <button
          type="button"
          className="hidden rounded-lg  px-5 py-2.5 font-semibold bg-emerald-700 text-white transition-all duration-300 hover:scale-105 hover:bg-emerald-800  hover:shadow-lg lg:block"
        >
          Join Us
        </button> */}
        <button class="btn-23">
          <span class="text">Join Us</span>
          <span aria-hidden="" class="marquee">Join Us</span>
        </button>
        <button
          type="button"
          className="rounded-md border border-green-300 p-2 text-emerald-800 lg:hidden"
          onClick={() => setIsMobileOpen((prevState) => !prevState)}
          aria-label="Toggle navigation menu"
        >
          <span className="block h-0.5 w-5 bg-emerald-800" />
          <span className="mt-1 block h-0.5 w-5 bg-emerald-800" />
          <span className="mt-1 block h-0.5 w-5 bg-emerald-800" />
        </button>
      </nav>

      {isMobileOpen && (
        <div className="border-t border-green-200 bg-white px-6 py-4 lg:hidden">
          {[...links].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={
                (activeSection === item.id
                  ? "mb-1 block rounded-md bg-green-200 px-3 py-2 text-sm font-semibold text-emerald-900"
                  : "mb-1 block rounded-md px-3 py-2 text-sm font-medium text-emerald-800 hover:bg-green-100")
              }
              onClick={(event) => scrollToSection(event, item.id)}
            >
              {item.label}
            </a>
          ))}

          {[
            { name: "Programs", key: "programs", items: programsLinks },
            { name: "Team", key: "team", items: teamLinks },
            { name: "Partners", key: "partners", items: partnerLinks },
          ].map((group) => (
            <div key={group.key} className="mt-2">
              <button
                type="button"
                className={
                  "w-full rounded-md px-3 py-2 text-left text-sm font-semibold hover:bg-green-100 " +
                  (isGroupActive(group.items) ? "text-green-700" : "text-emerald-800")
                }
                onClick={() =>
                  setOpenMobileGroup((prevValue) => (prevValue === group.key ? "" : group.key))
                }
              >
                {group.name}
              </button>

              {openMobileGroup === group.key && (
                <div className="mt-1 pl-3">
                  {group.items.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={
                        (activeSection === item.id
                          ? "mb-1 block rounded-md bg-green-200 px-3 py-2 text-sm font-semibold text-emerald-900"
                          : "mb-1 block rounded-md px-3 py-2 text-sm font-medium text-emerald-800 hover:bg-green-100")
                      }
                      onClick={(event) => scrollToSection(event, item.id)}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Smooth fade into hero section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-b from-transparent to-white/70" />
    </header>
  );
}

export default Navbar;
