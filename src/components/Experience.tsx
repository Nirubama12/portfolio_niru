import Section from "./Section";
import { experience } from "../data/profile";

export default function Experience() {
  return (
    <Section id="experience" kicker="Path" title={<>Where I've <span className="serif grad-text">been</span>.</>}>
      <ol className="timeline">
        {experience.map((e) => (
          <li className="card spotlight tl-item" key={e.role + e.org}>
            <div>
              <div className="tl-date">{e.dates}</div>
              <span className="tl-kind">{e.kind}</span>
            </div>
            <div>
              <h3>{e.role}</h3>
              <div className="tl-org">{e.org}</div>
              <ul>
                {e.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
