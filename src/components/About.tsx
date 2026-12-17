import { Section } from "./Reveal";
import { profile } from "../data/profile";

export default function About() {
  const a = profile.about;
  return (
    <Section id="about">
      <div className="dark-block about">
        <span className="label">02 / about</span>
        <h2 className="about-title">{a.title}</h2>
        <p className="about-text">{a.text}</p>
      </div>
    </Section>
  );
}
