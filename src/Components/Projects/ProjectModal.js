import { useEffect, useRef } from "react";
import "./ProjectModal.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import Carousel from "./Carousel";
import { Links, Tags } from "./ProjectMeta";
import gallery from "../../Data/gallery";

export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null);
  // gallery.js decides what is shown; the cover is the fallback.
  const listed = gallery[project.name];
  const slides = listed?.length ? listed : [{ src: project.img }];

  // A modal <dialog> provides the focus trap and returns focus when closed.
  useEffect(() => {
    const dialog = ref.current;
    if (dialog.showModal) dialog.showModal();
    else dialog.setAttribute("open", "");
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      if (dialog.close) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modalTitle"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      // Clicks that land on the dialog element itself are on the backdrop.
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modalPanel">
        <header>
          <h3 id="modalTitle">{project.name}</h3>
          <button className="modalClose" onClick={onClose} aria-label="Close">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </header>
        <div className="modalBody">
          <div className="modalMain">
            <Carousel slides={slides} label={project.name} />
            <Tags tags={project.tags} />
            <p className="modalSummary">{project.description}</p>
          </div>
          <div className="modalAside">
            {project.details && (
              <>
                <h4>Details</h4>
                {project.details.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </>
            )}
            {project.highlights && (
              <>
                <h4>Highlights</h4>
                <ul className="highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
            {(project.link || project.github) && (
              <>
                <h4>Links</h4>
                <Links project={project} />
              </>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
