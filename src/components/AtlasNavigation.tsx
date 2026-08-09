"use client";

import { useEffect, useRef, useState } from "react";

const navigationItems = [
  { label: "Work", id: "work" },
  { label: "Journey", id: "journey" },
  { label: "Capabilities", id: "capabilities" },
  { label: "Beyond", id: "beyond" },
  { label: "Education", id: "education" },
  { label: "Connect", id: "connect" },
] as const;

export function AtlasNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const resumeHref = "#resume";

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 36);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (current) setActiveSection(current.target.id);
      },
      { rootMargin: "-20% 0px -62% 0px", threshold: [0.01, 0.2, 0.5] },
    );

    navigationItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    firstMobileLinkRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="atlas-header" data-scrolled={scrolled || undefined}>
      <div className="atlas-nav-shell">
        <a className="atlas-brand" href="#home" aria-label="Neha Yejgar, back to introduction" onClick={closeMenu}>
          NEHA YEJGAR
        </a>

        <nav className="atlas-desktop-nav" aria-label="Primary navigation">
          {navigationItems.map(({ label, id }) => (
            <a
              href={`#${id}`}
              key={id}
              data-active={activeSection === id || undefined}
              aria-current={activeSection === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          className="atlas-resume-link"
          href={resumeHref}
          aria-label="Explore tailored résumé paths"
        >
          Résumé <span aria-hidden="true">↘</span>
        </a>

        <button
          className="atlas-menu-button"
          type="button"
          ref={menuButtonRef}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="atlas-mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      {menuOpen ? (
        <nav className="atlas-mobile-nav" id="atlas-mobile-menu" aria-label="Mobile navigation">
          <div className="atlas-mobile-nav-inner">
            {navigationItems.map(({ label, id }, index) => (
              <a
                href={`#${id}`}
                key={id}
                ref={index === 0 ? firstMobileLinkRef : undefined}
                data-active={activeSection === id || undefined}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={closeMenu}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {label}
              </a>
            ))}
            <a className="atlas-mobile-resume" href={resumeHref} onClick={closeMenu}>
              Résumé <span aria-hidden="true">↘</span>
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
