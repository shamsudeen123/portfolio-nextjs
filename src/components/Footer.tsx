import { profile } from "../data/portfolio";
import { ArrowUp, GitHub, LinkedIn, Mail } from "./Icons";

const Footer = () => (
  <footer className="footer">
    <div className="container footer__inner">
      <p className="footer__copy">
        <strong>{profile.name}</strong>
        <span>© {new Date().getFullYear()} · All Rights Reserved</span>
      </p>
      <ul className="socials" aria-label="Social links">
        <li>
          <a className="iconbtn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedIn />
          </a>
        </li>
        <li>
          <a className="iconbtn" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GitHub />
          </a>
        </li>
        <li>
          <a className="iconbtn" href={`mailto:${profile.email}`} aria-label="Email">
            <Mail />
          </a>
        </li>
        <li>
          <a className="btn btn--secondary btn--sm" href="#home">
            Back to top <ArrowUp width={16} height={16} />
          </a>
        </li>
      </ul>
    </div>
  </footer>
);

export default Footer;
