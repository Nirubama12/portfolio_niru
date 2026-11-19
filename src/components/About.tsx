import Section from "./Section";
import { profile } from "../data/profile";

export default function About() {
  return (
    <Section id="about" number="01" title="About me">
      <div className="about-grid">
        <div>
          {profile.about.map((para, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: para }} />
          ))}
        </div>
        <div className="stats">
          {profile.stats.map((s) => (
            <div className="stat" key={s.label}>
              <span className="stat-num">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
