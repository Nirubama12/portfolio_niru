import Section from "./Section";
import { profile } from "../data/profile";
import { CapIcon, PinIcon } from "./Icons";

export default function About() {
  return (
    <Section
      id="about"
      kicker="About"
      title={<>Engineer by training, <span className="serif grad-text">data scientist</span> by curiosity.</>}
    >
      <div className="bento">
        <div className="card spotlight bio">
          <div>
            {profile.about.map((para, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: para }} />
            ))}
          </div>
          <p className="bio-quote">“{profile.quote}”</p>
        </div>
        {profile.stats.slice(0, 2).map((s) => (
          <div className="card spotlight stat" key={s.label}>
            <span className="stat-num grad-text">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
        <div className="card spotlight now">
          <div className="card-label"><span className="pulse" /> Right now</div>
          <ul className="now-list">
            {profile.now.map((n) => (
              <li key={n.label}><span><b>{n.label}</b> {n.value}</span></li>
            ))}
          </ul>
        </div>
        <div className="card spotlight place">
          <div className="card-label">Based in</div>
          <div className="place-row">
            <span className="flag"><PinIcon /></span>
            <div><b>{profile.location}</b><span>Previously Chennai, India</span></div>
          </div>
          <div className="place-row">
            <span className="flag"><CapIcon /></span>
            <div><b>University of Washington</b><span>MS Data Science · 2026–2028</span></div>
          </div>
        </div>
      </div>
    </Section>
  );
}
