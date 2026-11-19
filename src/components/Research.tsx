import { Section, SecHead } from "./Reveal";
import ProjectVisual from "./ProjectVisual";
import { research } from "../data/profile";

export default function Research() {
  const p = research.patent;
  return (
    <Section id="research">
      <SecHead
        index="04"
        slug="research"
        title="Research & patent."
        desc="Applied ML research, from a patent-filed real-time coaching system to studying how LLMs drift."
      />
      <article className="patent">
        <div className="patent-visual">
          <ProjectVisual kind="pose" fit="contain" />
          <div className="patent-metric">
            <b>{p.metric}</b>
            <span>{p.metricLabel}</span>
          </div>
        </div>
        <div className="patent-body">
          <div className="patent-meta">
            <span className="patent-status"><i />{p.status}</span>
            <span className="mono">Application No. {p.number}</span>
          </div>
          <h3>{p.title}</h3>
          <p className="patent-summary">{p.summary}</p>
          <dl className="patent-points">
            {p.points.map((pt) => (
              <div key={pt.k}><dt>{pt.k}</dt><dd>{pt.v}</dd></div>
            ))}
          </dl>
          <ul className="wc-chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </article>

      <div className="research-row">
        {research.other.map((r) => (
          <div className="research-card" key={r.title}>
            <span className="label">{r.dates}</span>
            <h4>{r.title}</h4>
            <div className="research-org">{r.org}</div>
            <p>{r.text}</p>
          </div>
        ))}
        <div className="research-card interests">
          <span className="label">interests</span>
          <ul>{research.interests.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      </div>
    </Section>
  );
}
