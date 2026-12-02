import React, { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [showNavbar, setShowNavbar] = useState(true);

  // Smooth scrolling navigation
  const handleNavClick = (e, sectionId) => {
    e.preventDefault();

    const section = document.getElementById(sectionId);

    if (section) {
      const top =
        section.getBoundingClientRect().top + window.scrollY - 90;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: "smooth",
      });

      setActiveSection(sectionId);

      window.history.replaceState(
        null,
        "",
        "#" + sectionId
      );
    }
  };

  // Detect active section
  useEffect(() => {
    const sections = document.querySelectorAll(
      "#home, #about, #services, #events, #gallery, #booking, #contact"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Navbar hide/show on scroll
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 80) {
        setShowNavbar(true);
      } else if (currentScrollY > lastScrollY) {
        setShowNavbar(false);
      } else if (currentScrollY < lastScrollY) {
        setShowNavbar(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={
        "navbar " +
        (showNavbar ? "navbar-visible" : "navbar-hidden")
      }
    >
      <div className="nav-container">

        <a
          href="#home"
          className="nav-logo"
          onClick={(e) => handleNavClick(e, "home")}
        >
          EVENT<span>ORA.</span>
        </a>

        <div className="nav-links">

          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "home")}
            className={activeSection === "home" ? "active" : ""}
          >
            Home
          </a>

          <a
            href="#about"
            onClick={(e) => handleNavClick(e, "about")}
            className={activeSection === "about" ? "active" : ""}
          >
            About
          </a>

          <a
            href="#services"
            onClick={(e) => handleNavClick(e, "services")}
            className={activeSection === "services" ? "active" : ""}
          >
            Services
          </a>

          <a
            href="#events"
            onClick={(e) => handleNavClick(e, "events")}
            className={activeSection === "events" ? "active" : ""}
          >
            Events
          </a>

          <a
            href="#gallery"
            onClick={(e) => handleNavClick(e, "gallery")}
            className={activeSection === "gallery" ? "active" : ""}
          >
            Gallery
          </a>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className={activeSection === "contact" ? "active" : ""}
          >
            Contact
          </a>

        </div>

        <a
          href="#booking"
          onClick={(e) => handleNavClick(e, "booking")}
          className={
            "nav-booking " +
            (activeSection === "booking" ? "active-booking" : "")
          }
        >
          Book an Event
        </a>

        <button
          className="mobile-menu"
          aria-label="Open navigation menu"
        >
          <Menu size={25} />
        </button>

      </div>
    </nav>
  );
};

export default Navbar;