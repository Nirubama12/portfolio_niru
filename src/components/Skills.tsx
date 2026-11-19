import Section from "./Section";
import { skills } from "../data/profile";

export default function Skills() {
  return (
    <Section id="skills" number="02" title="Skills">
      <div className="skills-grid">
        {skills.map((group, i) => (
          <div className={`card ${i === skills.length - 1 && skills.length % 2 ? "skills-wide" : ""}`} key={group.title}>
            <h3>{group.title}</h3>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
