import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(() => {
    const hash = window.location.hash;
    return links.some((link) => link.href === hash)
      ? hash.slice(1)
      : "home";
  });

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio);

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    const syncWithHash = () => {
      const section = window.location.hash.slice(1);
      if (links.some((link) => link.href === `#${section}`)) {
        setActiveSection(section);
      }
    };

    window.addEventListener("hashchange", syncWithHash);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", syncWithHash);
    };
  }, []);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <a href="#home" className="logo" onClick={closeMenu}>
        GEO<span>FLEX.</span>
      </a>

      <div
        className={`nav-links ${isOpen ? "active" : ""}`}
        id="navigation-links"
      >
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={closeMenu}
            aria-current={activeSection === link.href.slice(1) ? "location" : undefined}
          >
            {link.name}
          </a>
        ))}
      </div>

      <div className="nav-socials">
        <a
          href="https://github.com/Geoflex-tech"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
        >
          <FaGithub size={20} />
        </a>

        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
        >
          <FaLinkedin size={20} />
        </a>
      </div>

      <button
        type="button"
        className="menu-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="navigation-links"
      >
        {isOpen ? <X size={25} /> : <Menu size={25} />}
      </button>
    </nav>
  );
}

export default Navbar;