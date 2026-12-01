import "./App.css";
import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import About from "./Components/About/About";
import Projects from "./Components/Projects/Projects";
import Contact from "./Components/Contact/Contact";

const getInitialTheme = () => {
    try {
        return localStorage.getItem("theme") === "light" ? "light" : "dark";
    } catch {
        return "dark";
    }
};

function App() {
    const [theme, setTheme] = useState(getInitialTheme);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        try {
            localStorage.setItem("theme", theme);
        } catch {
            // Storage can be unavailable (private mode); the toggle still works.
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    return (
        <MotionConfig reducedMotion="user">
            <Navbar theme={theme} toggleTheme={toggleTheme} />
            <main>
                <Hero />
                <About />
                <Projects />
                <Contact />
            </main>
        </MotionConfig>
    );
}

export default App;
