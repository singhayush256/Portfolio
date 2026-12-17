import { Project, projects } from '../data/portfolio';

interface ProjectsProps {
  onSelectCaseStudy: (project: Project) => void;
}

export function Projects({ onSelectCaseStudy }: ProjectsProps) {
  return (
    <section id="projects" className="section dark-section" aria-labelledby="projects-heading">
      <div className="section-head">
        <p className="eyebrow">02 / SELECTED WORK</p>
        <h2 id="projects-heading">
          Featured <i>projects.</i>
        </h2>
        <p className="section-sub">
          Two primary systems I've built across full-stack engineering and applied AI, with interactive case studies and verified architecture details.
        </p>
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <article className="project" key={project.id}>
            <div className="project-art">
              {project.previewImg ? (
                <img
                  className="project-preview"
                  src={project.previewImg}
                  alt={project.previewAlt ?? `${project.name} preview`}
                  loading="lazy"
                  width={1200}
                  height={750}
                />
              ) : (
                <>
                  <span>{project.num}</span>
                  <div className="art-mark" aria-hidden="true">
                    R
                  </div>
                  <small>RAG · CITATIONS · LANGGRAPH</small>
                </>
              )}
            </div>

            <div className="project-info">
              <p className="eyebrow">{project.tag}</p>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <h4>Key features</h4>
              <ul>
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <div className="tags" aria-label={`${project.name} technology stack`}>
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <button
                  type="button"
                  className="case-study-btn"
                  onClick={() => onSelectCaseStudy(project)}
                >
                  View Case Study →
                </button>
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  GitHub Repository ↗
                </a>
                {project.live ? (
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    Live Demo ↗
                  </a>
                ) : (
                  <span className="status-pill-inline" aria-label="Deployment status">
                    {project.liveStatusLabel ?? 'Deployment Coming Soon'}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
