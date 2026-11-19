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
            <a href="#top" className="brand-mark" aria-label="Back to top"><span>~/</span>{profile.displayName.toLowerCase()}</a>
            <span className="avail"><span className="dot" /><span className="avail-text">{profile.availability}</span></span>
          </div>
          <nav>
            <ul className="menu">
              {links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className={active === l.id ? "active" : ""}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="top-actions">
            <button className="icon-toggle" onClick={toggle} aria-label="Toggle dark mode">
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>
            <a href="#contact" className="btn btn-orange btn-sm">Say hello</a>
          </div>
        </div>
      </div>
    </header>
  );
}
