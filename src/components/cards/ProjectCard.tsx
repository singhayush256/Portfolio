import { Project } from '../../data/portfolio';
import { FloatingCard } from './FloatingCard';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelectCaseStudy: (project: Project) => void;
}

export function ProjectCard({ project, index, onSelectCaseStudy }: ProjectCardProps) {
  return (
    <div className="project">
      <FloatingCard
        className="project-art"
        elevation="lg"
        tiltStrength={1.3}
        staggerIndex={index}
      >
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
          <div className="project-art-fallback">
            <span>{project.num}</span>
            <div className="art-mark" aria-hidden="true">
              R
            </div>
            <small>RAG · CITATIONS · LANGGRAPH</small>
          </div>
        )}
      </FloatingCard>

      <FloatingCard
        as="article"
        className="project-info"
        elevation="lg"
        tiltStrength={1.0}
        staggerIndex={index + 1}
      >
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
      </FloatingCard>
    </div>
  );
}
