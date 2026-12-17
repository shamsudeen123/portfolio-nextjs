import { skillGroups } from "../data/portfolio";
import { TechIcon } from "./Icons";
import Spotlight from "./Spotlight";
import Reveal from "./Reveal";
import Section from "./Section";

const Skills = () => (
  <Section id="skills" title="Skills" eyebrow="03 / Toolkit">
    <div className="skills">
      {skillGroups.map((group, i) => (
        <Reveal key={group.title} delay={(i % 3) * 0.08} className={i === 0 ? "skills__feature" : undefined}>
        <Spotlight as="article" className={`card skills__group ${i === 0 ? "is-feature" : ""}`}>
          <h3 className="card__title">{group.title}</h3>
          <ul className="chips">
            {group.skills.map((skill) => (
              <li key={skill} className="chip">
                <TechIcon name={skill} />
                {skill}
              </li>
            ))}
          </ul>
        </Spotlight>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Skills;
