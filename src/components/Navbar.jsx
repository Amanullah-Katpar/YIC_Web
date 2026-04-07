import { useEffect, useState } from "react";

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

  // Keep active link synced with scroll position.
  useEffect(() => {
    function onScroll() {
      const scrollPosition = window.scrollY + 140;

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
    return activeSection === id
      ? "rounded-md bg-green-200 px-3 py-2 text-sm font-semibold text-emerald-800"
      : "rounded-md px-3 py-2 text-sm font-medium text-emerald-800 hover:bg-yellow-100 hover:text-emerald-900";
  }

  function Dropdown({ title, items, dropdownKey }) {
    return (
      <div
        className="relative"
        onMouseEnter={() => setOpenDesktopDropdown(dropdownKey)}
        onMouseLeave={() => setOpenDesktopDropdown("")}
      >
        <button
          type="button"
          className="rounded-md px-3 py-2 text-sm font-medium text-emerald-800 hover:bg-yellow-100 hover:text-emerald-900"
        >
          {title}
        </button>
        {openDesktopDropdown === dropdownKey && (
          <div className="absolute left-0 top-full z-20 w-56 pt-2">
            <div className="rounded-lg border border-green-200 bg-white p-2 shadow-md">
              {items.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={navLinkClass(item.id) + " block"}
                  onClick={(event) => scrollToSection(event, item.id)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <header className="sticky top-0 z-30 border-b border-green-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 md:px-8">
        <a href="#about" onClick={(event) => scrollToSection(event, "about")} className="text-lg font-bold text-green-600">
          YIC
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={navLinkClass(item.id)}
              onClick={(event) => scrollToSection(event, item.id)}
            >
              {item.label}
            </a>
          ))}

          <Dropdown title="Programs" items={programsLinks} dropdownKey="programs" />
          <Dropdown title="Team" items={teamLinks} dropdownKey="team" />
          <Dropdown title="Partners" items={partnerLinks} dropdownKey="partners" />
        </div>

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
              className={navLinkClass(item.id) + " mb-1 block"}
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
                className="w-full rounded-md px-3 py-2 text-left text-sm font-semibold text-emerald-800 hover:bg-yellow-100"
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
                      className={navLinkClass(item.id) + " mb-1 block"}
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
    </header>
  );
}

export default Navbar;
