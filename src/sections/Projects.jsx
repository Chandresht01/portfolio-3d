import portfolio from "../assets/project/portfolio.jpg";
import restaurant from "../assets/project/restaurant.jpg";
import weather from "../assets/project/weather.jpg";
import { motion } from "framer-motion";
import "../styles/projects.css";
function Projects() {

  const projects = [
  {
    title: "Personal Portfolio",
    tech: "React + CSS",
    desc: "A modern portfolio website.",
    image: portfolio,
    live: "#",
    github: "#",
  },

  {
    title: "Restaurant Website",
    tech: "HTML CSS JavaScript",
    desc: "Responsive Restaurant Website.",
    image: restaurant,
    live: "#",
    github: "#",
  },

  {
    title: "Weather App",
    tech: "React API",
    desc: "Weather Forecast App.",
    image: weather,
    live: "#",
    github: "#",
  },
];

  return (

<section id="projects" className="projects">

<h2 className="section-title">

Featured Projects

</h2>

<div className="project-grid">

{

projects.map((project,index)=>(

<motion.div
  className="project-card"
  key={index}
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  whileHover={{
    scale: 1.05,
    rotate: 1,
  }}
  transition={{ duration: 0.5 }}
  viewport={{ once: true }}
>

<div className="project-image">
  <img
    src={project.image}
    alt={project.title}
    className="project-img"
  />
</div>

<h3>{project.title}</h3>

<h4>{project.tech}</h4>

<p>{project.desc}</p>

<div className="project-buttons">

  <a
    href={project.live}
    target="_blank"
    rel="noreferrer"
  >
    Live Demo
  </a>

  <a
    href={project.github}
    target="_blank"
    rel="noreferrer"
  >
    GitHub
  </a>

</div>

</motion.div>

))

}

</div>

</section>

  );

}

export default Projects;