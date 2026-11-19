import { useEffect, useState } from "react";
import { useTheme } from "../hooks/useTheme";
import { profile } from "../data/profile";
import { MoonIcon, SunIcon } from "./Icons";

const links = ["About", "Skills", "Projects", "Experience", "Contact"];

export default function Nav() {
  const { theme, toggle } = useTheme();
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      // active = last section whose top is above the middle of the viewport
      let current = "";
      for (const l of links) {
        const el = document.getElementById(l.toLowerCase());
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) current = l.toLowerCase();
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <header className="nav">
        <a href="#top" className="logo" aria-label="Back to top">
          <span className="logo-mark">{profile.initials}</span>
          {profile.firstName}
        </a>
        <nav>
          <ul className="nav-links">
            {links.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className={active === l.toLowerCase() ? "active" : ""}>
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button className="theme-toggle" onClick={toggle} aria-label="Toggle dark mode">
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
        </button>
      </header>
    </>
  );
}
