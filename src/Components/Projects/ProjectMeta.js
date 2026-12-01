import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare, faFileLines, faPlay } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

// Label each link by where it goes.
const describeLink = (url) => {
  if (url.includes("youtube.com")) return { label: "Watch video", icon: faPlay };
  if (url.includes("drive.google.com")) return { label: "View design", icon: faFileLines };
  return { label: "Live site", icon: faArrowUpRightFromSquare };
};

export function Links({ project, children }) {
  const links = [];
  if (project.link) links.push({ url: project.link, ...describeLink(project.link) });
  if (project.github) links.push({ url: project.github, label: "Source", icon: faGithub });

  return (
    <div className="projectLinks">
      {children}
      {links.map(({ url, label, icon }) => (
        <a key={url} href={url} target="_blank" rel="noreferrer" aria-label={`${label}: ${project.name}`}>
          <FontAwesomeIcon icon={icon} /> {label}
        </a>
      ))}
    </div>
  );
}

export function Tags({ tags }) {
  return (
    <ul className="tags">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
