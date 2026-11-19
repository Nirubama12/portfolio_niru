import { Section, SecHead } from "./Reveal";
import { skills } from "../data/profile";

export default function Capabilities() {
  return (
    <Section id="capabilities">
      <SecHead index="05" slug="stack" title="Tech stack." desc="What I bring to a team, from the database schema to the model evaluation report." />
      <div className="caps">
        {skills.map((g, i) => (
          <div className="cap" key={g.title}>
            <span className="idx">// 0{i + 1}</span>
            <h3>{g.title}</h3>
            <p className="cap-blurb">{g.blurb}</p>
            <ul className="cap-list">{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
