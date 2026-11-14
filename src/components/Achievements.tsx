import { award, education, profile } from "../data/portfolio";
import { Cap, Trophy } from "./Icons";
import Section from "./Section";

const Achievements = () => (
  <Section id="achievements" title="Achievements & Education">
    <div className="honours">
      <figure className="card award" data-reveal>
        <img
          className="award__img"
          src={award.image.src}
          alt={`${profile.name} receiving the ${award.title} at ${award.org}`}
          width={award.image.width}
          height={award.image.height}
          loading="lazy"
          decoding="async"
        />
        <div className="award__body">
          <span className="badge-icon"><Trophy /></span>
          <figcaption>
            <h3 className="card__title">{award.title}</h3>
            <p className="muted">{award.org} · {award.year}</p>
          </figcaption>
          <blockquote>“{award.quote}”</blockquote>
        </div>
      </figure>

      <article className="card education" data-reveal>
        <span className="badge-icon"><Cap /></span>
        <h3 className="card__title">{education.degree}</h3>
        <p className="muted">{education.institution}</p>
        <p className="muted">{education.period}</p>
      </article>
    </div>
  </Section>
);

export default Achievements;
