import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useState } from "react";
import { projectFilters, projects, type Project } from "../data/portfolio";
import { ArrowRight } from "./Icons";
import Spotlight from "./Spotlight";
import ProjectModal from "./ProjectModal";
import Reveal from "./Reveal";
import Section from "./Section";

type Filter = (typeof projectFilters)[number];

const Projects = () => {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const reduce = useReducedMotion();
  const closeModal = useCallback(() => setSelected(null), []);

  const featured = projects.filter((p) => p.details.aiStack);
  const rest = projects.filter((p) => !p.details.aiStack);
  const visible = filter === "All" ? rest : rest.filter((p) => p.categories.includes(filter));

  const filters = (
    <div className="filters" role="group" aria-label="Filter projects">
      {projectFilters.map((f) => (
        <button
          key={f}
          type="button"
          className={`filter ${filter === f ? "is-active" : ""}`}
          aria-pressed={filter === f}
          onClick={() => setFilter(f)}
        >
          {f}
        </button>
      ))}
    </div>
  );

  return (
    <Section id="projects" title="Projects" eyebrow="05 / Selected work">
      <p className="subhead">Featured AI systems</p>
      <div className="featured">
        {featured.map((p, i) => {
          const [problem, outcome] = p.summary.split(" → ");
          return (
            <Reveal key={p.title} delay={i * 0.08}>
              <Spotlight as="article" className="card case">
                <div className="case__top">
                  <span className="ai-badge">AI</span>
                  <span className="case__num">0{i + 1}</span>
                </div>
                <h3 className="case__title">{p.title}</h3>
                <dl className="case__story">
                  <div><dt>Problem</dt><dd>{problem}</dd></div>
                  <div><dt>Solution</dt><dd>{outcome.charAt(0).toUpperCase() + outcome.slice(1)}</dd></div>
                </dl>
                <ul className="case__points">
                  {p.details.deliverables.slice(0, 3).map((d) => <li key={d}>{d}</li>)}
                </ul>
                <ul className="tags" aria-label="Technologies">
                  {p.details.aiStack!.split(", ").map((t) => <li key={t} className="tag tag--accent">{t}</li>)}
                </ul>
                <button type="button" className="project__more" onClick={() => setSelected(p)}>
                  Read the case study <ArrowRight width={16} height={16} />
                  <span className="sr-only"> for {p.title}</span>
                </button>
              </Spotlight>
            </Reveal>
          );
        })}
      </div>

      <div className="subhead-row">
        <p className="subhead">More projects</p>
        {filters}
      </div>
      <motion.ul className="projects" aria-live="polite" layout>
        <AnimatePresence mode="popLayout">
        {visible.map((p) => (
          <Spotlight
            as="li"
            key={p.title}
            className={`card project ${p.categories.includes("AI") ? "is-ai" : ""}`}
            layout
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
          >
            <div className="project__media">
              <img
                src={p.image.src}
                alt={`${p.title} logo`}
                width={p.image.width}
                height={p.image.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="project__body">
              <p className="project__cats">
                {p.categories.includes("AI") && <span className="ai-badge">AI</span>}
                {p.categories.filter((c) => c !== "AI").join(" · ")}
              </p>
              <h3 className="card__title">{p.title}</h3>
              <p className="project__summary">{p.summary}</p>
              <ul className="tags" aria-label="Technologies">
                {p.tags.map((t) => (
                  <li key={t} className="tag">{t}</li>
                ))}
              </ul>
              <button type="button" className="project__more" onClick={() => setSelected(p)}>
                View details <ArrowRight width={16} height={16} />
                <span className="sr-only"> for {p.title}</span>
              </button>
            </div>
          </Spotlight>
        ))}
        </AnimatePresence>
      </motion.ul>
      <ProjectModal project={selected} onClose={closeModal} />
    </Section>
  );
};

export default Projects;
