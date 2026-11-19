import { Section, SecHead } from "./Reveal";
import { profile } from "../data/profile";

export default function Stats() {
  return (
    <Section id="stats">
      <SecHead index="02" slug="impact" title="Impact, measured." desc="Numbers from production systems, research and hackathons." />
      <div className="stats">
        {profile.stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-num">{s.value}</div>
            <p className="stat-label">{s.label}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
