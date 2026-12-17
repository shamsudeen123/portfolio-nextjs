import { about } from "../data/portfolio";
import Section from "./Section";

const About = () => (
  <Section id="about" title="About" eyebrow="01 / Profile">
    <div className="prose" data-reveal>
      {about.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  </Section>
);

export default About;
