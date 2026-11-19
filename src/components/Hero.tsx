import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

function Rotator({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <span className="rotator">
      <span className="word" key={i}>{words[i]}</span>
    </span>
  );
}

function CodeCard() {
  return (
    <div className="code-card" aria-hidden>
      <div className="code-top">
        <i /><i /><i />
        <span>~/nirubama/about.py</span>
      </div>
      <div className="code-body">
        <span className="tk-k">class</span> <span className="tk-p">Nirubama</span>(<span className="tk-p">Engineer</span>):{"\n"}
        {"    "}<span className="tk-c"># SWE → Data Science → AI</span>{"\n"}
        {"    "}location = <span className="tk-s">"Seattle, WA"</span>{"\n"}
        {"    "}school   = <span className="tk-s">"UW · MS Data Science"</span>{"\n"}
        {"    "}previous = <span className="tk-s">"SAP Labs · 2 yrs"</span>{"\n"}
        {"\n"}
        {"    "}stack = [{"\n"}
        {"        "}<span className="tk-s">"Python"</span>, <span className="tk-s">"Go"</span>, <span className="tk-s">"SQL"</span>,{"\n"}
        {"        "}<span className="tk-s">"PyTorch"</span>, <span className="tk-s">"LangGraph"</span>,{"\n"}
        {"    "}]{"\n"}
        {"\n"}
        {"    "}<span className="tk-k">def</span> <span className="tk-p">impact</span>(self):{"\n"}
        {"        "}<span className="tk-k">return</span> {"{"}<span className="tk-s">"teams_served"</span>: <span className="tk-n">200</span>,{"\n"}
        {"                "}<span className="tk-s">"hackathon"</span>: <span className="tk-s">"2nd / 22"</span>{"}"}{"\n"}
        {"\n"}
        <span className="tk-c">&gt;&gt;&gt;</span> <span className="caret" />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="aurora"><span /><span /><span /></div>
      <div className="grid-bg" />
      <div className="container hero-inner">
        <div className="stagger">
          <span className="pill">
            <span className="pulse" />
            {profile.availability}
          </span>
          <h1>
            Hi, I'm <span className="serif grad-text">{profile.firstName}</span>.
          </h1>
          <p className="roles">
            I build <Rotator words={profile.roles} />
          </p>
          <p className="lead">{profile.intro}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              See my work <ArrowIcon />
            </a>
            <a href="#contact" className="btn btn-ghost">Get in touch</a>
          </div>
          <div className="socials">
            <a className="icon-btn" href="https://github.com/Nirubama12" target="_blank" rel="noopener" aria-label="GitHub"><GitHubIcon /></a>
            <a className="icon-btn" href="https://linkedin.com/in/nirubama-anbu" target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon /></a>
            <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
          </div>
        </div>
        <CodeCard />
      </div>
      <div className="scroll-hint">Scroll</div>
    </section>
  );
}
