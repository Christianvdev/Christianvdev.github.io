import { content } from "../content";
import Reveal from "./Reveal";
import Chips from "./Chips";

export default function Projects() {
  return (
    <section>
      <div className="container">
        <Reveal as="h2" className="h2">
          A small selection of{" "}
          <span className="accent">recent projects</span>
        </Reveal>

        {content.projects.map((project) => (
          <Reveal
            as="article"
            className="project"
            key={project.title}
          >
            <div className="shot">
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
              />
            </div>

            <div>
              <h3>{project.title}</h3>
              <p className="muted">{project.description}</p>

              <Chips items={project.tech} />

              <div className="project-actions">
                {project.liveUrl ? (
                  <a className="btn btn-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live demo ↗</a>
                ) : (
                  <span className="btn btn-disabled" aria-disabled="true">Live demo unavailable</span>
                )}
                <a className="btn btn-ghost" href={project.repoUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}