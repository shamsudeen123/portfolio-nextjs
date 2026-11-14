import { useEffect, useRef } from "react";
import type { Project } from "../data/portfolio";
import { Check, Close } from "./Icons";

interface Props {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: Props) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = Boolean(project);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      // Keep keyboard focus inside the dialog.
      const focusable = panelRef.current.querySelectorAll<HTMLElement>("button, a[href]");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, [open, onClose]);

  if (!project) return null;
  const d = project.details;
  const specs: [string, string][] = [
    ["Frontend", d.frontend],
    ["Backend", d.backend],
    ["Database", d.database],
    ["Authentication", d.authentication],
  ];
  if (d.aiStack) specs.unshift(["AI Stack", d.aiStack]);

  return (
    <div className="modal" onMouseDown={onClose}>
      <div
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        ref={panelRef}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal__head">
          <div>
            <p className="project__cats">{project.categories.join(" · ")}</p>
            <h3 className="modal__title" id="modal-title">{d.projectName}</h3>
          </div>
          <button type="button" ref={closeRef} className="iconbtn" onClick={onClose} aria-label="Close details">
            <Close />
          </button>
        </div>

        <div className="modal__body">
          <dl className="specs">
            {specs.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <h4>Overview</h4>
          <p>{d.description}</p>

          <h4>Deliverables</h4>
          <ul className="checks">
            {d.deliverables.map((item) => (
              <li key={item}>
                <Check width={16} height={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
