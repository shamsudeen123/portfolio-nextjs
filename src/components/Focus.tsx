import { BrainCircuit, Handshake, Layers, type LucideIcon } from "lucide-react";
import { focusAreas } from "../data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";
import Spotlight from "./Spotlight";

const icons: Record<string, LucideIcon> = { brain: BrainCircuit, layers: Layers, handshake: Handshake };

const Focus = () => (
  <Section id="focus" title="What I Do" eyebrow="02 / Focus">
    <div className="focus">
      {focusAreas.map((f, i) => {
        const Icon = icons[f.icon];
        return (
          <Reveal key={f.title} delay={i * 0.1}>
            <Spotlight className="card focus__card" as="article">
              <span className="focus__icon"><Icon size={22} strokeWidth={1.8} aria-hidden /></span>
              <h3 className="card__title">{f.title}</h3>
              <p className="focus__text">{f.text}</p>
              <ul className="focus__list">
                {f.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </Spotlight>
          </Reveal>
        );
      })}
    </div>
  </Section>
);

export default Focus;
