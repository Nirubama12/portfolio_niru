import { Section } from "./Reveal";
import { profile } from "../data/profile";

export default function About() {
  const a = profile.about;
  return (
    <Section id="about">
      <div className="dark-block">
        <span className="label">03 / about</span>
        <div className="about-grid">
          <div>
            <h2 className="about-title">
              {a.title[0]} <span className="hl">{a.title[1]}</span>{a.title[2]}
            </h2>
            <div className="about-copy">
              {a.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
          <div style={{ alignSelf: "end" }}>
            <div className="now-head"><span className="dot" /><span className="label">Right now</span></div>
            <ul className="now">
              {a.now.map((n) => (
                <li key={n.label}><span className="k">{n.label}</span><span className="v">{n.value}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
