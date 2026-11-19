import { useState } from "react";
import Section from "./Section";
import { projects, type ProjectCategory } from "../data/profile";

const filters: { label: string; value: ProjectCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "ML / AI", value: "ml" },
  { label: "Software", value: "swe" },
  { label: "Data", value: "data" },
];

export default function Projects() {
  const [active, setActive] = useState<ProjectCategory | "all">("all");
  const shown = projects.filter((p) => active === "all" || p.category === active);

  return (
    <Section id="projects" number="03" title="Projects">
      <div className="filters">
        {filters.map((f) => (
          <button
            key={f.value}
            className={`filter ${active === f.value ? "active" : ""}`}
            onClick={() => setActive(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="projects-grid">
        {shown.map((p) => (
          <article className="card project" key={p.title}>
            <div className="project-top">
              <span className="badge">{p.badge}</span>
              <span className="status mono">{p.status}</span>
            </div>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <ul className="tags mono">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {p.links && p.links.length > 0 && (
              <div className="project-links">
                {p.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noopener">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
