import { Section, SecHead } from "./Reveal";
import { experience } from "../data/profile";

export default function Journey() {
  return (
    <Section id="journey">
      <SecHead index="06" slug="experience" title="Experience & education." desc="Chennai to Seattle: computer science, two years shipping at SAP, and now data science at UW." />
      <ol className="journey">
        {experience.map((e) => (
          <li className="j-row" key={e.role + e.org}>
            <div>
              <div className="j-date">{e.dates}</div>
              <span className="j-kind">{e.kind}</span>
            </div>
            <div>
              <h3 className="j-role">{e.role}</h3>
              <div className="j-org">{e.org}</div>
            </div>
            <ul className="j-points">{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
