import Section from "./Section";
import { experience } from "../data/profile";

export default function Experience() {
  return (
    <Section id="experience" number="04" title="Experience & Education">
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.role + e.org}>
            <div className="tl-head">
              <h3>
                {e.role} · <span className="accent">{e.org}</span>
              </h3>
              <span className="mono tl-date">{e.dates}</span>
            </div>
            <ul>
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
