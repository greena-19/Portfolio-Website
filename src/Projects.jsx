// Projects.js
import React, { useEffect, useRef } from "react";
import "./Projects.css";

function Projects() {
  const projectRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    projectRefs.current.forEach((project) => {
      if (project) observer.observe(project);
    });

    return () => {
      projectRefs.current.forEach((project) => {
        if (project) observer.unobserve(project);
      });
    };
  }, []);

  const projects = [
    { title: "Project One", description: "This is the first project." },
    { title: "Project Two", description: "This is the second project." },
    { title: "Project Three", description: "This is the third project." },
    { title: "Project Four", description: "This is the fourth project." },
    { title: "Project Five", description: "This is the fifth project." },
    { title: "Project Six", description: "This is the sixth project." },
  ];

  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>
      <div className="project-container">
        {projects.map((project, index) => (
          <div
            key={index}
            className="project-box"
            ref={(el) => (projectRefs.current[index] = el)}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
