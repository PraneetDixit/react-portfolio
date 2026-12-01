import "./Contact.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import Section, { Reveal } from "../Section/Section";
import contact from "../../Data/contact";

const cards = [
  { title: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: faEnvelope },
  { title: "GitHub", value: "PraneetDixit", href: contact.github, icon: faGithub, external: true },
  { title: "LinkedIn", value: "praneet-dixit", href: contact.linkedin, icon: faLinkedin, external: true },
];

export default function Contact() {
  return (
    <>
      <Section
        id="contact"
        label="03 / Contact"
        title="Get in touch"
        intro="Open to conversations about mechanical design, robotics and software."
        alt
        glow
      >
        <Reveal className="contactGrid">
          {cards.map(({ title, value, href, icon, external }) => (
            <a
              key={title}
              className="contactCard"
              href={href}
              {...(external && { target: "_blank", rel: "noreferrer" })}
            >
              <FontAwesomeIcon icon={icon} className="contactIcon" />
              <h3>{title}</h3>
              <span className="contactValue">{value}</span>
            </a>
          ))}
        </Reveal>
      </Section>
      <footer>
        <div className="container">
          <span>© {new Date().getFullYear()} Praneet Dixit</span>
          <a href="#home">
            Back to top <FontAwesomeIcon icon={faArrowUp} />
          </a>
        </div>
      </footer>
    </>
  );
}
