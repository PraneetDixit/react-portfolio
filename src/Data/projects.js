import nssc from "../Resources/nssc.png";
import mount from "../Resources/mount.jpg";
import stylecast from "../Resources/stylecast.png";
import propup from "../Resources/propup.png";
import proboticists from "../Resources/Proboticists.png";
import robotix from "../Resources/robotix.png";
import joint from "../Resources/joint.png";
import polarix from "../Resources/polarix.jpeg"

import arkCover from "../Resources/ark0.jpg";

/*
 * Every project needs: name, description, img, tags.
 * Optional:
 *   link, github  - buttons on the card (and in the modal)
 * Hardware projects only, since software projects have no modal:
 *   highlights    - short bullet points, shown in the modal
 *   details       - extra paragraphs, shown in the modal
 * Modal images are listed in ./gallery.js.
 */
const projects = {
    software: [
        {
            name: "Team Proboticists",
            description: "Website for Proboticists, a next gen robotics club",
            img: proboticists,
            link: "https://proboticists.tech",
            tags: ["NextJS"],
        },
        {   
            name: "stylecast",
            description: "Immersive website for a brand",
            img: stylecast,
            link: "https://stylecast.de",
            tags: ["GatsbyJS", "Anime.js", "Three.js"],
        },
        {
            name: "Robotix",
            description: "Web portal for Technology Robotix Society, IIT Kharagpur",
            img: robotix,
            link: "https://robotix.in",
            tags: ["NextJS", "Three.js", "GSAP"],
        },
        {
            name: "NSSC",
            description:
                "Web portal for National Students' Space Challenge - Asia's largest astrotech fest",
            img: nssc,
            link: "https://nssc.in",
            tags: ["NextJS", "Three.js"],
        },
    ],
    hardware: [
        {
            name: "ARK0 & ARK1",
            description:
                "Two autonomous drones built for the International Micro Aerial Vehicle Competition 2026, securing 10th rank internationally.",
            img: arkCover,
            tags: ["Autonomous Drones", "Fabrication", "Embedded Systems", "ROS2"],
            highlights: [
                "Engineered and fabricated two autonomous drones within a strict 1.7 kg weight limit and a compact 30 × 36.8 × 21.6 cm volume",
                "Made compact, lightweight CFRP airframes and assembled and integrated the embedded hardware",
                "Architected telemetry and communication pipelines over a 2.5 GHz network using ROS2 topics, delivering sub-second latency",
                "Constructed a scaled-down testing arena for pre-flight hardware validation, and handled on-site repairs and strategic assistance",
            ],
            details: [
                "I participated in the International Micro Aerial Vehicle Competition 2026, organised by INSA in Strasbourg, France, representing Aerial Robotics Kharagpur. We secured 10th rank internationally.",
            ],
        },
        {
            name: "Polarix",
            description:
                "Competition-ready Mars rover designed by Team Proboticists for autonomous and remote planetary exploration under extreme terrain conditions.",
            img: polarix,
            link: "https://www.proboticists.tech/competitions/irc",
            tags: ["Mechanical Design", "Fabrication", "System integration"],
            highlights: [
                "Featured in International Rover Challenge 2026, securing 27th position out of 50+ teams",
                "Modular architecture, featuring quick-swap modules for robotic arm and science payload",
                "Features a 5-DOF robotic arm with a range of 1.2 m, capable of picking objects up to 5 kg in weight",
            ],
            details: [
                "Built with a modular architecture, it integrates robust mobility, embedded control, long-range communication, and scientific payloads to simulate real Mars mission operations.",
                "Polarix emphasizes reliability, adaptability, and mission efficiency, bridging academic innovation with practical space-robotics engineering.",
                "I led the mechanical design and fabrication of the robotic arm, providing precise manipulation capabilities to the rover, and contributed to the overall system integration and testing.",
            ],
        },
        {
            name: "Joint Detector",
            description:
                "An automated, hardware-software splice detection system designed to protect high-precision printheads in continuous-feed digital printing.",
            img: joint,
            github: "https://github.com/PraneetDixit/Joint-Detector",
            tags: ["Mechanical Design", "Embedded Systems", "Python"],
            highlights: [
                "Arduino Nano with TCS3200 colour sensing, auto-calibrated at startup",
                "Standalone battery mode or PC-connected mode with on-screen alert",
                "3D-printed case and clamp, designed in SolidWorks",
            ],
            details: [
                "Paper spools in roll-form digital printing are often spliced together with tape. The taped joint is thicker and stiffer than the paper, and can damage a printhead if it passes underneath.",
                "The detector watches for a colour that differs from the baseline paper and warns the operator in time to lift the printhead, let the joint pass and resume printing.",
            ],
        },
        {
            name: "ProPup Feet Design",
            description:
                "Mechanically compliant feet for enhanced grip and terrain adaptability",
            img: propup,
            link: "https://www.youtube.com/watch?v=H2i242ck_zw",
            tags: ["Mechanical Design"],
            highlights: [
                "Conceptualised a 3-claw quadruped foot with compliant TPU pads to maximise terrain adaptability while ensuring manufacturability",
                "Engineered a passive string-actuated grip mechanism that uses ground reaction forces to engage the claws without active power",
                "Devised a self-centering ball-and-socket ankle joint with a wave spring and metal bearings for compact slope adaptation",
            ],
            details: [
                "Robotic dogs struggle with grip and stability on rough terrain. This foot design is an attempt to give them better grip and stabilisation across a variety of surfaces.",
                "It combines compliant contact pads, claws that engage under the robot's own weight and a self-centering ankle, with manufacturability kept in mind.",
            ],
        },
        {
            name: "Differential Mount Design",
            description: "Mechanical design of a differential mount for FSAE cars",
            img: mount,
            link: "https://drive.google.com/file/d/1T4sCruGT4CqGxKzEEHGZod3c3XAxd1PA/view?usp=sharing",
            tags: ["Mechanical Design"],
            highlights: [
                "Designed for strength, low weight and ease of manufacture within the given constraints",
                "Studied different mount designs, drawing on real-world automotive setups",
                "Iterated on material selection, geometry and reinforcement to optimise factor of safety while keeping weight in check",
            ],
            details: [
                "The differential mount secures the differential while handling the forces of vehicle operation. The aim was to develop a design within the given constraints that is strong, lightweight and easy to manufacture, and holds up under extreme conditions.",
                "Different mount designs were studied, taking inspiration from real-world automotive setups, before iterating on the design.",
            ],
        },
    ],
};

export default projects;
