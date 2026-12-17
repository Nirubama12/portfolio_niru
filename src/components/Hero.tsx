import { useState } from "react";
import { profile } from "../data/profile";
import { ArrowRight, GitHubIcon, LinkedInIcon, MailIcon, DownloadIcon } from "./Icons";

function Photo() {
  const [ok, setOk] = useState(Boolean(profile.photo));
  if (!ok) return null;
  return (
    <figure className="photo rise d1">
      <img
        src={`${import.meta.env.BASE_URL}${profile.photo}`}
        alt={`Portrait of ${profile.name}`}
        onError={() => setOk(false)}
      />
    </figure>
  );
}

export default function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero-top">
        <div className="hero-name rise">
          <span className="prompt"><span>$</span> whoami</span>
          <h1 className="big-name" aria-label={profile.displayName}>
            {profile.displayName}<span className="cursor" aria-hidden />
          </h1>
        </div>
        <p className="hero-blurb rise d1">{profile.headline}</p>
        <Photo />
      </div>

      <div className="hero-meta rise d2">
        <div className="meta-left">
          <span className="label">{profile.roleLine}</span>
          <div className="socials">
            <a className="social" href={profile.socials[0].url} target="_blank" rel="noopener" aria-label="GitHub"><GitHubIcon /></a>
            <a className="social" href={profile.socials[1].url} target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon /></a>
            <a className="social" href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
          </div>
        </div>
        <div className="hero-actions">
          <a href="#work" className="btn btn-orange">View projects <ArrowRight /></a>
          <a href="#contact" className="btn btn-outline">Get in touch</a>
          {profile.resume && (
            <a href={`${import.meta.env.BASE_URL}${profile.resume}`} download className="btn btn-outline"><DownloadIcon /> Résumé</a>
          )}
        </div>
      </div>
    </section>
  );
}
