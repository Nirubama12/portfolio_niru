import { useState } from "react";
import { profile } from "../data/profile";
import { ArrowRight } from "./Icons";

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
      <figcaption><span className="dot" />{profile.location}</figcaption>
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
        <span className="label">{profile.roleLine}</span>
        <div className="hero-actions">
          <a href="#work" className="btn btn-orange">View projects <ArrowRight /></a>
          <a href="#contact" className="btn btn-outline">Get in touch</a>
        </div>
      </div>
    </section>
  );
}
