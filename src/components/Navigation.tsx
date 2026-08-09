"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

export type SiteMode = "recruiter" | "journey";

const navItems = ["About", "Experience", "Projects", "Skills", "Leadership", "Education"];

type NavigationProps = {
  activeSection: string;
  mode: SiteMode;
  onModeChange: (mode: SiteMode) => void;
};

export function Navigation({ activeSection, mode, onModeChange }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const resumeHref = profile.contact.resumeAvailable
    ? profile.contact.resumeUrl
    : `mailto:${profile.contact.email}?subject=${encodeURIComponent("Tailored resume request")}`;

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 28);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  const toggleMode = () => onModeChange(mode === "recruiter" ? "journey" : "recruiter");

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a className="brand" href="#home" aria-label="Neha A. Yejgar, home">
        <span className="brand-mark">NY</span>
        <span className="brand-name">Neha A. Yejgar</span>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map((item) => {
          const id = item.toLowerCase();
          return <a key={id} href={`#${id}`} className={activeSection === id ? "active" : ""} aria-current={activeSection === id ? "location" : undefined}>{item}</a>;
        })}
      </nav>

      <div className="header-actions">
        <button className="view-toggle" onClick={toggleMode} type="button" aria-label={`Switch to ${mode === "recruiter" ? "interactive journey" : "recruiter"} view`}>
          {mode === "recruiter" ? "Recruiter" : "Journey"}
        </button>
        <a className="nav-resume" href={resumeHref} {...(profile.contact.resumeAvailable ? { download: true } : {})} aria-label={profile.contact.resumeAvailable ? "View resume" : "Request a tailored resume"}>Resume</a>
        <a className="nav-contact" href="#contact">Contact</a>
        <button type="button" className="mobile-menu-button icon-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            {navItems.map((item) => {
              const id = item.toLowerCase();
              return <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{item}</a>;
            })}
            <button type="button" onClick={() => { toggleMode(); setOpen(false); }}>Switch to {mode === "recruiter" ? "Journey" : "Recruiter"} view</button>
            <a href={resumeHref} onClick={() => setOpen(false)}>{profile.contact.resumeAvailable ? "View Resume" : "Request Resume"}</a>
            <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
