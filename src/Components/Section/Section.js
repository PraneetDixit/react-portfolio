import { motion } from "motion/react";
import CursorGlow from "../CursorGlow/CursorGlow";

export function Reveal({ children, delay = 0, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default function Section({ id, label, title, intro, alt, split, glow, children }) {
  return (
    <section
      id={id}
      className={["section", alt && "alt", glow && "glow"].filter(Boolean).join(" ")}
    >
      {glow && <CursorGlow />}
      <div className={split ? "container split" : "container"}>
        <Reveal className="sectionHead">
          <p className="eyebrow">{label}</p>
          <h2>{title}</h2>
          {intro && <p>{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
