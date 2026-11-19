import { useState } from "react";
import { useInView } from "./Section";
import { profile } from "../data/profile";
import { ArrowIcon } from "./Icons";

export default function Contact() {
  const { ref, visible } = useInView<HTMLElement>();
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
    <section id="contact" ref={ref} className={`section container reveal ${visible ? "visible" : ""}`}>
      <div className="cta">
        <span className="kicker">Contact</span>
        <h2>
          Let's build something <span className="serif">together</span>.
        </h2>
        <p>
          I'm open to software engineering, data science, ML and GenAI roles and internships.
          If you have an opportunity or just want to chat, my inbox is open.
        </p>
        <div className="cta-actions">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            Say hello <ArrowIcon />
          </a>
          <button className="btn btn-ghost" onClick={copy} style={{ font: "inherit", cursor: "pointer" }}>
            {profile.email}
          </button>
        </div>
        <div className="copied" aria-live="polite">{copied ? "✓ Copied to clipboard" : ""}</div>
      </div>
    </section>
  );
}
