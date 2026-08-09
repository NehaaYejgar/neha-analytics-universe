"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Rocket, X } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";

export type SiteMode = "recruiter" | "journey";

const navItems = ["Home", "About", "Experience", "Projects", "Skills", "Leadership", "Education", "Contact"];

type NavigationProps = {
  activeSection: string;
  mode: SiteMode;
  onModeChange: (mode: SiteMode) => void;
};

export function Navigation({ activeSection, mode, onModeChange }: NavigationProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Neha A. Yejgar, home">
        <span className="brand-mark">NY</span>
        <span className="brand-name">Neha A. Yejgar</span>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map((item) => {
          const id = item.toLowerCase();
          return (
            <a key={id} href={`#${id}`} className={activeSection === id ? "active" : ""} aria-current={activeSection === id ? "location" : undefined}>
              {item}
            </a>
          );
        })}
      </nav>

      <div className="header-actions">
        <div className="mode-switch" aria-label="Exploration mode">
          <button className={mode === "recruiter" ? "selected" : ""} onClick={() => onModeChange("recruiter")} type="button">Recruiter</button>
          <button className={mode === "journey" ? "selected" : ""} onClick={() => onModeChange("journey")} type="button"><Rocket size={14} aria-hidden="true" /> Journey</button>
        </div>
        {profile.contact.resumeAvailable ? (
          <a className="button button-small" href={profile.contact.resumeUrl} download>Resume</a>
        ) : null}
        <button type="button" className="mobile-menu-button icon-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {navItems.map((item) => {
              const id = item.toLowerCase();
              return <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{item}</a>;
            })}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
