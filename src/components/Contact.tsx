import { useState } from "react";
import { contact, profile } from "../data/portfolio";
import useScrollReveal from "../hooks/useScrollReveal";
import { Check, Copy, Download, LinkedIn, Mail, Phone } from "./Icons";

const Contact = () => {
  const ref = useScrollReveal<HTMLElement>();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="section" id="contact" ref={ref} aria-labelledby="contact-title">
      <div className="container">
        <div className="cta" data-reveal>
          <h2 className="cta__title" id="contact-title">{contact.heading}</h2>
          <p className="cta__text">{contact.text}</p>
          <div className="cta__actions">
            <a className="btn btn--primary" href={profile.resume} download>
              <Download /> Download Resume
            </a>
            <a className="btn btn--secondary" href={`mailto:${profile.email}`}>
              <Mail /> Email Me
            </a>
            <a className="btn btn--secondary" href={`tel:${profile.phone}`} aria-label={`Call ${profile.phoneDisplay}`}>
              <Phone /> {profile.phoneDisplay}
            </a>
            <a className="btn btn--secondary" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedIn /> LinkedIn
            </a>
          </div>
          <button type="button" className="cta__email" onClick={copyEmail}>
            <span>{profile.email}</span>
            {copied ? <Check width={16} height={16} /> : <Copy width={16} height={16} />}
            <span className="sr-only">{copied ? "Copied" : "Copy email address"}</span>
          </button>
          <p className="cta__status" role="status">{copied ? "Email copied to clipboard" : ""}</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
