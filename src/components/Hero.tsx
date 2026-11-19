import { useState } from "react";
import { profile } from "../data/profile";
import { ArrowRight, ArrowUpRight } from "./Icons";

function Showcase() {
  const actual = [38, 52, 44, 60, 55];
  const forecast = [62, 58, 70, 66, 74, 71, 80, 77];
  return (
    <div className="showcase rise d4">
      <div className="showcase-head">
        <div>
          <div className="showcase-title"><span className="label">featured_project</span>Neri Cash · Cash-flow copilot</div>
          <a href="#work" className="showcase-link">Explore the work <ArrowUpRight /></a>
        </div>
        <div>
          <div className="idx">// 01</div>
          <div className="idx-bars"><i /><i /><i /><i /></div>
        </div>
      </div>
      <div className="screen">
        <div className="screen-top">
          <h3>Forecasting cash, <span className="hl">13 weeks</span> ahead.</h3>
          <p className="screen-copy">
            A copilot for small businesses whose vendors and customers all use different invoice formats.
            It ingests messy CSV, XLSX and Zoho data, forecasts cash flow and suggests what to do today.
            2nd of 22 teams at the Claude Impact Lab Hackathon.
          </p>
        </div>
        <div className="checks">
          <span>Data ingestion</span><span>13-week forecast</span><span>Daily next actions</span>
        </div>
        <div className="widgets" aria-hidden>
          <div className="widget light">
            <div className="w-label">Hackathon result</div>
            <div className="w-num">2nd / 22</div>
            <div className="w-sub">Seattle AI Week 2026</div>
          </div>
          <div className="widget">
            <div className="w-label">cash_forecast(weeks=13)</div>
            <div className="w-bars">
              {actual.map((h, i) => <i key={`a${i}`} style={{ height: `${h}%`, animationDelay: `${0.5 + i * 0.05}s` }} />)}
              {forecast.map((h, i) => <i key={`f${i}`} className="f" style={{ height: `${h}%`, animationDelay: `${0.75 + i * 0.05}s` }} />)}
            </div>
          </div>
          <div className="widget">
            <div className="w-label">Next action</div>
            <div className="w-action">Chase the oldest overdue invoice before Friday.<br /><b>Suggested</b></div>
          </div>
        </div>
      </div>
    </div>
  );
}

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
          <div className="meta-left">
            <span className="label">{profile.roleLine}</span>
            <a href="#research" className="award-chip"><i />{profile.badge} <ArrowUpRight /></a>
          </div>
          <div className="hero-actions">
            <a href="#work" className="btn btn-orange">View projects <ArrowRight /></a>
            <a href="#contact" className="btn btn-outline">Get in touch</a>
          </div>
        </div>

        <Showcase />
    </section>
  );
}
