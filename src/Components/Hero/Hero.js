import "./Hero.css";
import { motion } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import RoverGraphic from "./RoverGraphic";
import CursorGlow from "../CursorGlow/CursorGlow";
import contact from "../../Data/contact";

// Outline of a spur gear centred on the origin.
const gearPath = (teeth, outer, inner) => {
  const step = (Math.PI * 2) / teeth;
  const at = (r, a) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    d += `${i ? "L" : "M"}${at(inner, a)}L${at(outer, a + step * 0.2)}`;
    d += `L${at(outer, a + step * 0.45)}L${at(inner, a + step * 0.65)}`;
  }
  return `${d}Z`;
};

function Gear({ className, teeth, size }) {
  return (
    <svg className={className} viewBox="-110 -110 220 220" width={size} height={size} aria-hidden="true">
      <path d={gearPath(teeth, 106, 90)} />
      <circle r="66" strokeDasharray="6 6" />
      <circle r="24" />
      <path d="M-100 0H100M0 -100V100" strokeDasharray="14 5 3 5" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      <CursorGlow />
      <Gear className="gear gearLarge" teeth={28} size={520} />
      <Gear className="gear gearSmall" teeth={16} size={300} />

      <div className="container heroGrid">
        <motion.div
          className="heroText"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="heroKicker">Mechanical Engineering · IIT Kharagpur</p>
          <h1>Praneet Dixit</h1>
          <p className="heroRole">Mechanical Design | Robotics | Full-Stack Developer</p>
          <p className="heroLead">
            I design, build, and test physical systems, from the first CAD model
            to working hardware.
          </p>
          <div className="heroActions">
            <a className="button primary" href="#projects">
              View projects <FontAwesomeIcon icon={faArrowRight} />
            </a>
            <a className="button" href="#contact">Get in touch</a>
          </div>
          <ul className="heroSocial">
            <li>
              <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FontAwesomeIcon icon={faGithub} />
              </a>
            </li>
            <li>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} aria-label="Email">
                <FontAwesomeIcon icon={faEnvelope} />
              </a>
            </li>
          </ul>
        </motion.div>

        <motion.figure
          className="heroFigure"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          <RoverGraphic />
        </motion.figure>
      </div>
    </section>
  );
}
