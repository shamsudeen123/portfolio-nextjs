import { useCallback, useState } from "react";
import { projectFilters, projects, type Project } from "../data/portfolio";
import { ArrowRight } from "./Icons";
import ProjectModal from "./ProjectModal";
import Section from "./Section";

type Filter = (typeof projectFilters)[number];

const Projects = () => {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const visible = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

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
    <Section id="projects" title="Projects" aside={filters}>
      <ul className="projects" aria-live="polite">
        {visible.map((p) => (
          <li key={p.title} className="card project">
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
              <p className="project__cats">{p.categories.join(" · ")}</p>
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
          </li>
        ))}
      </ul>
      <ProjectModal project={selected} onClose={closeModal} />
    </Section>
  );
};

export default Projects;
