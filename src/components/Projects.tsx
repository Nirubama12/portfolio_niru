import { useState } from "react";
import { Section, SecHead } from "./Reveal";
import ProjectVisual from "./ProjectVisual";
import { ArrowUpRight } from "./Icons";
import { projects, type Project, type ProjectCategory } from "../data/profile";

const filters: { label: string; value: ProjectCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "ML / AI", value: "ml" },
  { label: "Software", value: "swe" },
  { label: "Data", value: "data" },
];

function CaseStudy({ p, n }: { p: Project; n: number }) {
  return (
    <article className="showcase case">
      <div className="showcase-head">
        <div>
          <div className="showcase-title">
            <span className="label">{p.status}</span>
            {p.title} <span className="case-sub">· {p.subtitle}</span>
          </div>
          <div className="case-links">
            <span className="case-tags">{p.hashtags.join(" ")}</span>
            {p.links?.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener" className="showcase-link">
                {l.label} <ArrowUpRight />
              </a>
            ))}
          </div>
        </div>
        <div>
          <div className="idx">// {String(n).padStart(2, "0")}</div>
          <div className="idx-bars">
            {projects.map((_, i) => <i key={i} className={i === n - 1 ? "on" : ""} />)}
          </div>
        </div>
      </div>

      <div className="screen">
        <div className="screen-top">
          <h3>{p.headline[0]}<span className="hl">{p.headline[1]}</span>{p.headline[2]}</h3>
          <p className="screen-copy">{p.description}</p>
        </div>
        <div className="checks">
          {p.features.map((f) => <span key={f}>{f}</span>)}
        </div>
        <div className="widgets">
          <div className="widget light">
            <div className="w-label">result</div>
            <div className="w-num">{p.metric}</div>
            <div className="w-desc">{p.metricLabel}</div>
            {p.highlights?.map((h) => (
              <div className="w-hl" key={h.label}><b>{h.value}</b><span>{h.label}</span></div>
            ))}
          </div>
          <div className="widget visual" aria-hidden>
            <ProjectVisual kind={p.visual} fit="contain" />
          </div>
          <div className="widget">
            <div className="w-label">my_role</div>
            <p className="w-role">{p.role}</p>
            <ul className="w-tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState<ProjectCategory | "all">("all");
  const count = (v: ProjectCategory | "all") => (v === "all" ? projects.length : projects.filter((p) => p.category === v).length);

  return (
    <Section id="work">
      <SecHead
        index="03"
        slug="projects"
        title="Projects."
        desc="Systems I've shipped in production at SAP, plus things I've built at hackathons and on my own."
      />
      <div className="filters">
        {filters.map((f) => (
          <button key={f.value} className={`filter ${active === f.value ? "active" : ""}`} onClick={() => setActive(f.value)}>
            {f.label}<sup>{count(f.value)}</sup>
          </button>
        ))}
      </div>
      <div className="cases" key={active}>
        {projects.map((p, i) =>
          active === "all" || p.category === active ? <CaseStudy key={p.title} p={p} n={i + 1} /> : null
        )}
      </div>
    </Section>
  );
}
