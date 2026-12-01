import "./About.css";
import Section, { Reveal } from "../Section/Section";

export default function About() {
  return (
    <Section id="about" label="01 / About" title="About me" alt split>
      <Reveal className="aboutText">
        <p>
          I’m a third-year undergraduate student at IIT Kharagpur pursuing a B.Tech in Mechanical Engineering,
          and a hardware enthusiast who loves to design, build, and test physical systems.
        </p>
        <p>
          My core focus lies in mechanical design, primarily for robotics and mechatronic applications.
          I enjoy taking ideas from initial CAD models all the way to functional hardware.
        </p>
        <p>
          Apart from the mechanical side, I also actively develop software. Whether it's writing
          code to interface with robotic systems, analyzing engineering data, or building industry-grade
          applications like Learning Management Systems (LMS), Management Information Systems (MIS),
          and full-stack websites, I love tackling engineering challenges from end to end.
        </p>
      </Reveal>
    </Section>
  );
}
