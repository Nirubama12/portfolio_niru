import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section className="hero container">
      <p className="eyebrow mono">Hi, my name is</p>
      <h1>{profile.name}.</h1>
      <h2 className="subtitle">{profile.tagline}</h2>
      <p className="lead">{profile.intro}</p>
      <div className="hero-actions">
        <a href="#projects" className="btn btn-primary">View my work</a>
        <a href={`${import.meta.env.BASE_URL}resume.pdf`} className="btn btn-ghost" target="_blank" rel="noopener">
          Download résumé
        </a>
      </div>
      <ul className="socials">
        {profile.socials.map((s) => (
          <li key={s.label}>
            <a href={s.url} target={s.url.startsWith("mailto:") ? undefined : "_blank"} rel="noopener">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
