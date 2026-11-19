import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <div className="footer-links">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.url} target={s.url.startsWith("mailto:") ? undefined : "_blank"} rel="noopener">
              {s.label}
            </a>
          ))}
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
