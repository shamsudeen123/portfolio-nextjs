import type { ReactNode } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

interface SectionProps {
  id: string;
  title: string;
  /** Small label above the heading, e.g. "01 / About". */
  eyebrow?: string;
  /** Optional content placed to the right of the heading (e.g. filter tabs). */
  aside?: ReactNode;
  children: ReactNode;
}

const Section = ({ id, title, eyebrow, aside, children }: SectionProps) => {
  const ref = useScrollReveal<HTMLElement>();
  return (
    <section className="section" id={id} ref={ref} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section__head" data-reveal>
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 className="section__title" id={`${id}-title`}>{title}</h2>
          </div>
          {aside}
        </header>
        {children}
      </div>
    </section>
  );
};

export default Section;
