import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-row">
          <span>© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
          <div className="footer-links">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.url} target={s.url.startsWith("mailto:") ? undefined : "_blank"} rel="noopener">{s.label}</a>
            ))}
            <a href="#top">Top ↑</a>
          </div>
        </div>
        <div className="footer-name" aria-hidden>{profile.displayName.toLowerCase()}</div>
      </div>
    </footer>
  );
}
