import React from "react";
import projectsData from "./data/projectsData";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="projects" className="ProjectsSection">
      <h2 className="projects-title">Projects</h2>
      <div className="projects-grid">
        {projectsData.map((project) => (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            key={project.id}
            className="project-card-modern"
          >
            <div className="card-header">
              <h3>{project.title}</h3>
              <span className="project-id">#{project.id}</span>
            </div>

            <div className="card-body">
              <p className="subtitle">{project.subtitle}</p>
              <p className="description">{project.description}</p>
            </div>

            <div className="card-footer">
              <div className="tech-stack">
                {project.tech.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
