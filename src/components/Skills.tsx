import { skillGroups } from "../data/portfolio";
import { TechIcon } from "./Icons";
import Section from "./Section";

const Skills = () => (
  <Section id="skills" title="Skills">
    <div className="skills">
      {skillGroups.map((group) => (
        <article key={group.title} className="card skills__group" data-reveal>
          <h3 className="card__title">{group.title}</h3>
          <ul className="chips">
            {group.skills.map((skill) => (
              <li key={skill} className="chip">
                <TechIcon name={skill} />
                {skill}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </Section>
);

export default Skills;
