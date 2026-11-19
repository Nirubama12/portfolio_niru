import { useState } from "react";
import Section from "./Section";
import { projects, type Project, type ProjectCategory } from "../data/profile";
import { ArrowUpRight, TrophyIcon } from "./Icons";

const filters: { label: string; value: ProjectCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "ML / AI", value: "ml" },
  { label: "Software", value: "swe" },
  { label: "Data", value: "data" },
];

/** Decorative 13-week cash forecast chart for the featured card. */
function ForecastVisual() {
  const actual = [42, 55, 48, 62, 58];
  const forecast = [64, 60, 71, 68, 76, 73, 82, 79];
  return (
    <div className="feature-visual" aria-hidden>
      <span className="fv-label">cash_forecast(weeks=13)</span>
      <div className="fv-bars">
        {actual.map((h, i) => <i key={`a${i}`} className="dim" style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }} />)}
        {forecast.map((h, i) => <i key={`f${i}`} style={{ height: `${h}%`, animationDelay: `${(i + 5) * 60}ms` }} />)}
      </div>
      <div className="fv-legend"><span className="dim">actual</span><span>forecast</span></div>
    </div>
  );
}

function Card({ p }: { p: Project }) {
  const body = (
    <div>
      <div className="project-meta">
        <span className={`badge ${p.award ? "award" : ""}`}>
          {p.award && <TrophyIcon />}
          {p.badge}
        </span>
        <span className="status">{p.status}</span>
      </div>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <ul className="tags">
        {p.tags.map((t) => <li key={t}>{t}</li>)}
      </ul>
      {p.links && p.links.length > 0 && (
        <div className="project-links">
          {p.links.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noopener">
              {l.label} <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
  return (
    <article className={`card spotlight project ${p.featured ? "featured" : ""}`}>
      {body}
      {p.featured && <ForecastVisual />}
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState<ProjectCategory | "all">("all");
  const shown = projects.filter((p) => active === "all" || p.category === active);

  return (
    <Section
      id="projects"
      kicker="Selected work"
      title={<>Things I've <span className="serif grad-text">built</span>.</>}
      head={(heading) => (
        <div className="projects-head">
          {heading}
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
        </div>
      )}
    >
      <div className="projects-grid" key={active}>
        {shown.map((p) => <Card key={p.title} p={p} />)}
      </div>
    </Section>
  );
}
