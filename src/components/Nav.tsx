import { useEffect, useState } from "react";
import { useTheme } from "../hooks/useTheme";
import { profile } from "../data/profile";
import { MoonIcon, SunIcon } from "./Icons";

const links = [
  { label: "Home", id: "top" },
  { label: "About", id: "about" },
  { label: "Projects", id: "work" },
  { label: "Research", id: "research" },
  { label: "Stack", id: "capabilities" },
  { label: "Experience", id: "journey" },
  { label: "Contact", id: "contact" },
];

export default function Nav() {
  const { theme, toggle } = useTheme();
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 900 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      let current = "top";
      for (const l of links.slice(1)) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = l.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="topbar">
      <div className="container">
        <div className="topbar-inner">
          <div className="brand">
            <a href="#top" className="brand-mark" aria-label={`${profile.displayName.toLowerCase()}, back to top`}><span>~/</span>{profile.displayName.toLowerCase()}</a>
            <span className="avail"><span className="dot" /><span className="avail-text">{profile.availability}</span></span>
          </div>
          <nav aria-label="Sections">
            <ul className="menu">
              {links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className={active === l.id ? "active" : ""} aria-current={active === l.id ? "location" : undefined}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="top-actions">
            <button className="icon-toggle" onClick={toggle} aria-label="Toggle dark mode">
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>
            <a href="#contact" className="btn btn-orange btn-sm">Say hello</a>
            <button
              className="icon-toggle menu-toggle"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-menu" className="mobile-menu" aria-label="Sections">
            <ul>
              {links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className={active === l.id ? "active" : ""} onClick={() => setOpen(false)}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
