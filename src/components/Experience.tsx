import { experiences } from "../data/portfolio";
import { MapPin } from "./Icons";
import Section from "./Section";

const Experience = () => (
  <Section id="experience" title="Experience" eyebrow="04 / Track record">
    <ol className="timeline">
      {experiences.map((x) => (
        <li key={x.company} className={`timeline__item ${x.current ? "is-current" : ""}`} data-reveal>
          <div className="timeline__meta">
            <span className="timeline__period">{x.period}</span>
            <span className="timeline__loc">
              <MapPin width={14} height={14} /> {x.location}
            </span>
          </div>
          <div className="timeline__body">
            <h3 className="timeline__role">
              {x.role} <span className="timeline__company">· {x.company}</span>
            </h3>
            <ul className="bullets">
              {x.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <ul className="tags" aria-label="Technologies">
              {x.tags.map((t) => (
                <li key={t} className="tag">{t}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
