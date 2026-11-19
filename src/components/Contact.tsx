import Section from "./Section";
import { profile } from "../data/profile";

export default function Contact() {
  return (
    <Section id="contact" number="05" title="Get in touch" center className="contact">
      <p>
        I'm open to software engineering, data science, ML and GenAI roles and internships.
        If you have an opportunity or just want to chat, my inbox is open.
      </p>
      <a href={`mailto:${profile.email}`} className="btn btn-primary">Say hello</a>
    </Section>
  );
}
