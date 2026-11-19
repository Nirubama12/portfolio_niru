import { useState } from "react";
import { Section, SecHead } from "./Reveal";
import ProjectVisual from "./ProjectVisual";
import { ArrowUpRight } from "./Icons";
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
  const count = (v: ProjectCategory | "all") => (v === "all" ? projects.length : projects.filter((p) => p.category === v).length);

  return (
    <Section id="work">
      <SecHead
        index="03"
        slug="projects"
        title="Selected projects."
        desc="Systems I've shipped in production at SAP, plus things I've built at hackathons and on my own."
      />
      <div className="filters">
        {filters.map((f) => (
          <button key={f.value} className={`filter ${active === f.value ? "active" : ""}`} onClick={() => setActive(f.value)}>
            {f.label}<sup>{count(f.value)}</sup>
          </button>
        ))}
      </div>
      <div className="work-grid" key={active}>
        {shown.map((p, i) => (
          <article className={`work-card ${p.wide ? "wide" : ""}`} key={p.title} style={{ animationDelay: `${i * 60}ms` }}>
            <div className="wc-media">
            <div className="wc-top">
              <span className="wc-title">{p.title}</span>
              <span className="wc-tags">{p.hashtags.join(" ")}</span>
            </div>
            <div className="wc-visual">
              <ProjectVisual kind={p.visual} />
              <span className="wc-status">{p.status}</span>
            </div>
            </div>
            <div className="wc-body">
              <div className="wc-metric">{p.metric}</div>
              <p className="wc-metric-label">{p.metricLabel}</p>
              {p.highlights && (
                <div className="wc-highlights">
                  {p.highlights.map((h) => (
                    <div key={h.label}><b>{h.value}</b><span>{h.label}</span></div>
                  ))}
                </div>
              )}
              <p className="wc-desc">{p.description}</p>
              <ul className="wc-chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              {p.links && p.links.length > 0 && (
                <div className="wc-links">
                  {p.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noopener">{l.label} <ArrowUpRight /></a>)}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
