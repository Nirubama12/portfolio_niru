import { useState } from "react";
import { Section } from "./Reveal";
import { ArrowRight, GitHubIcon, LinkedInIcon, DownloadIcon } from "./Icons";
import { profile } from "../data/profile";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Section id="contact">
      <div className="dark-block contact-block">
        <span className="label">07 / contact</span>
        <h2 className="contact-big">
          Let's build something <span className="hl">together.</span>
        </h2>
        <div className="contact-row">
          <p>
            I'm open to ML engineering, data science and forward deployed engineering internships and roles.
            If you have an opportunity or just want to chat, my inbox is open.
          </p>
          <div>
            <div className="contact-actions">
              <a href={`mailto:${profile.email}`} className="btn btn-orange">Say hello <ArrowRight /></a>
              <button className="btn btn-outline" onClick={copy}>{copied ? "Copied ✓" : "Copy email"}</button>
              <a className="btn btn-outline" href={profile.socials[1].url} target="_blank" rel="noopener"><LinkedInIcon /> LinkedIn</a>
              <a className="btn btn-outline" href={profile.socials[0].url} target="_blank" rel="noopener"><GitHubIcon /> GitHub</a>
              {profile.resume && (
                <a href={`${import.meta.env.BASE_URL}${profile.resume}`} download className="btn btn-outline"><DownloadIcon /> Résumé</a>
              )}
            </div>
            <div className="copied">{profile.email}</div>
            <span className="sr-only" aria-live="polite">{copied ? "Email address copied to clipboard" : ""}</span>
          </div>
        </div>
      </div>
    </Section>
  );
}
