import { marqueeSkills } from "../data/portfolio";
import { TechIcon } from "./Icons";

/** Slow-scrolling strip of the core stack. Duplicated once so the loop is seamless. */
const Marquee = () => (
  <div className="marquee" aria-label="Core technologies">
    <ul className="marquee__track">
      {[...marqueeSkills, ...marqueeSkills].map((s, i) => (
        <li key={i} aria-hidden={i >= marqueeSkills.length || undefined}>
          <TechIcon name={s} /> {s}
        </li>
      ))}
    </ul>
  </div>
);

export default Marquee;
