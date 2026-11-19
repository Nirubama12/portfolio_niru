import Section from "./Section";
import { skills } from "../data/profile";

export default function Skills() {
  const all = skills.flatMap((g) => g.items);
  return (
    <Section id="skills" kicker="Toolkit" title={<>The <span className="serif grad-text">stack</span> I reach for.</>}>
      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...all, ...all].map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>
      </div>
      <div className="skills-grid">
        {skills.map((group, i) => (
          <div className="card spotlight skill-card" key={group.title}>
            <h3><span className="num">0{i + 1}</span>{group.title}</h3>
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
