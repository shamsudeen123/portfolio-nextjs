import type { ReactNode } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

interface SectionProps {
  id: string;
  title: string;
  /** Optional content placed to the right of the heading (e.g. filter tabs). */
  aside?: ReactNode;
  children: ReactNode;
}

const Section = ({ id, title, aside, children }: SectionProps) => {
  const ref = useScrollReveal<HTMLElement>();
  return (
    <section className="section" id={id} ref={ref} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section__head" data-reveal>
          <h2 className="section__title" id={`${id}-title`}>{title}</h2>
          {aside}
        </header>
        {children}
      </div>
    </section>
  );
};

export default Section;
