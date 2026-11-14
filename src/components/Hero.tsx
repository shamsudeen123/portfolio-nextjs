import { profile, stats } from "../data/portfolio";
import { ArrowRight, GitHub, LinkedIn, Mail, MapPin } from "./Icons";

const Hero = () => (
  <section className="hero" id="home" aria-labelledby="hero-title">
    <div className="hero__bg" aria-hidden />
    <div className="container">
      <div className="hero__content">
        <div className="hero__id rise">
          <img
            className="hero__avatar"
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={175}
            height={236}
          />
          <span className="status">
            <span className="status__dot" aria-hidden /> {profile.status}
          </span>
        </div>

        <h1 className="hero__title rise" id="hero-title" style={{ animationDelay: "60ms" }}>
          {profile.name}
        </h1>
        <p className="hero__role rise" style={{ animationDelay: "120ms" }}>
          {profile.title}
        </p>
        <p className="hero__tagline rise" style={{ animationDelay: "180ms" }}>
          {profile.tagline}
        </p>

        <div className="hero__ctas rise" style={{ animationDelay: "240ms" }}>
          <a className="btn btn--primary" href="#projects">
            View Projects <ArrowRight />
          </a>
          <a className="btn btn--secondary" href="#contact">
            Contact Me
          </a>
        </div>

        <div className="hero__meta rise" style={{ animationDelay: "300ms" }}>
          <span className="hero__loc">
            <MapPin width={16} height={16} /> {profile.location}
          </span>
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
          </ul>
        </div>
      </div>

      <dl className="stats rise" style={{ animationDelay: "360ms" }}>
        {stats.map((s) => (
          <div key={s.label} className="stats__item">
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Hero;
