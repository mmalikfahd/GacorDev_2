import { useState } from "react";
import projectsData from "../data/projects";
import "./Project.css";

export default function Project() {
  return (
    <section className="project">
      <div className="project-container">
        <h2 className="project-heading">
          My <span className="project-heading-accent">Projects</span>
        </h2>
        <div className="project-divider" />
        <p className="project-subtitle">
          Projek yang telah saya kerjakan selama Kelas 11
        </p>

        <div className="project-grid">
          {projectsData.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ title, desc, tech, color, link, image }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      className={`project-card ${hover ? "project-card-hover" : ""}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="project-card-thumb">
        <img src={image} alt={title} className="project-card-img" />
        <div className="project-card-overlay" style={{ background: `linear-gradient(to top, ${color}22, transparent)` }} />
      </div>
      <div className="project-card-body">
        <h3 className="project-card-title">{title}</h3>
        <p className="project-card-desc">{desc}</p>
        <div className="project-card-techs">
          {tech.map((t) => (
            <span key={t} className="project-card-tech">{t}</span>
          ))}
        </div>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card-link"
        >
          Lihat Project &rarr;
        </a>
      </div>
    </div>
  );
}
