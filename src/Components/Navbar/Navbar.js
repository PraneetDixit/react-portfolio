import React, { useState, useEffect, useRef } from "react";
import "./Navbar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faMoon, faSun, faXmark } from "@fortawesome/free-solid-svg-icons";

const links = [
  ["#about", "About"],
  ["#projects", "Projects"],
  ["#contact", "Contact"],
];

export default function Navbar({ theme, toggleTheme }) {
  const [expand, setExpand] = useState(false);
  const navRef = useRef();

  useEffect(() => {
    const closeDropdown = (e) => {
      if (!navRef.current.contains(e.target)) {
        setExpand(false);
      }
    };
    document.body.addEventListener("mousedown", closeDropdown);
    return () => document.body.removeEventListener("mousedown", closeDropdown);
  }, []);

  return (
    <header className="navbar" ref={navRef}>
      <nav className="container">
        <a className="brand" href="#home">
          Praneet Dixit
        </a>
        <ul id="navLinks" className={expand ? "show" : ""}>
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href} onClick={() => setExpand(false)}>{label}</a>
            </li>
          ))}
        </ul>
        <button
          className="iconButton"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
        >
          <FontAwesomeIcon icon={theme === "light" ? faMoon : faSun} />
        </button>
        <button
          className="iconButton hamburger"
          onClick={() => setExpand(!expand)}
          aria-label="Menu"
          aria-expanded={expand}
          aria-controls="navLinks"
        >
          <FontAwesomeIcon icon={expand ? faXmark : faBars} />
        </button>
      </nav>
    </header>
  );
}
