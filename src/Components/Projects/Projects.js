import { useState } from "react";
import "./Projects.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExpand } from "@fortawesome/free-solid-svg-icons";
import Section, { Reveal } from "../Section/Section";
import ProjectModal from "./ProjectModal";
import { Links, Tags } from "./ProjectMeta";
import projects from "../../Data/projects";

const tabs = [
  { id: "hardware", label: "Hardware" },
  { id: "software", label: "Software" },
];

// Only cards given `onOpen` (hardware) lead to a modal.
function ProjectCard({ project, onOpen }) {
  return (
    <article className="card">
      {/* The picture opens the modal too; keyboard users get the Details button. */}
      <div
        className={onOpen ? "cardImage clickable" : "cardImage"}
        onClick={onOpen && (() => onOpen(project))}
      >
        <img src={project.img} alt={project.name} />
      </div>
      <div className="cardBody">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <Tags tags={project.tags} />
        <Links project={project}>
          {onOpen && (
            <button
              className="detailsButton"
              onClick={() => onOpen(project)}
              aria-label={`Details: ${project.name}`}
              aria-haspopup="dialog"
            >
              <FontAwesomeIcon icon={faExpand} /> Details
            </button>
          )}
        </Links>
      </div>
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState("hardware");
  const [selected, setSelected] = useState(null);

  // Arrow keys move between tabs, as expected of a tab list.
  const onTabKeyDown = (e) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!by) return;
    const current = tabs.findIndex((tab) => tab.id === active);
    const next = tabs[(current + by + tabs.length) % tabs.length];
    setActive(next.id);
    document.getElementById(`tab-${next.id}`).focus();
  };

  return (
    <Section id="projects" label="02 / Projects" title="Projects">
      <div className="tabList" role="tablist" aria-label="Project type" onKeyDown={onTabKeyDown}>
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            id={`tab-${id}`}
            role="tab"
            aria-selected={active === id}
            aria-controls="projectPanel"
            tabIndex={active === id ? 0 : -1}
            onClick={() => setActive(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        id="projectPanel"
        className={`projectGrid ${active}`}
        role="tabpanel"
        aria-labelledby={`tab-${active}`}
      >
        {projects[active].map((project, index) => (
          <Reveal key={project.name} delay={(index % 3) * 0.07}>
            <ProjectCard
              project={project}
              onOpen={active === "hardware" ? setSelected : undefined}
            />
          </Reveal>
        ))}
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </Section>
  );
}
