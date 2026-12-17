import { motion } from 'framer-motion';
import { Project } from '../data/portfolio';
import { useModalEscape } from '../hooks/useModalEscape';

interface ProjectCaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({ project, onClose }: ProjectCaseStudyModalProps) {
  useModalEscape(project !== null, onClose);

  if (!project) return null;

  const { caseStudy } = project;

  return (
    <motion.div
      className="case-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="case-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="case-modal-head">
          <div>
            <p className="eyebrow">{project.tag}</p>
            <h2 id="case-study-title">{project.title}</h2>
          </div>
          <button
            type="button"
            className="case-close"
            onClick={onClose}
            aria-label="Close case study"
          >
            Close ×
          </button>
        </div>

        <div className="case-modal-body">
          <div className="case-section">
            <h3>1. Overview</h3>
            <p>{caseStudy.overview}</p>
          </div>

          <div className="case-two-col">
            <div className="case-section">
              <h3>2. Problem Statement</h3>
              <p>{caseStudy.problemStatement}</p>
            </div>
            <div className="case-section">
              <h3>3. Solution</h3>
              <p>{caseStudy.solution}</p>
            </div>
          </div>

          <div className="case-section">
            <h3>4. Key Features</h3>
            <ul className="case-list">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="case-section">
            <h3>5. Technology Stack</h3>
            <div className="tags">
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>

          <div className="case-section">
            <h3>6. Architecture Diagram</h3>
            <p className="case-arch-summary">{caseStudy.architectureSummary}</p>
            <div className="arch-diagram" role="region" aria-label={`${project.name} architecture diagram`}>
              {caseStudy.architectureLayers.map((layer, index) => (
                <div className="arch-step" key={layer.title}>
                  <div className="arch-card">
                    <span className="arch-layer-num">0{index + 1}</span>
                    <h4>{layer.title}</h4>
                    <p className="arch-detail">{layer.detail}</p>
                    <ul>
                      {layer.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  {index < caseStudy.architectureLayers.length - 1 && (
                    <div className="arch-arrow" aria-hidden="true">
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {caseStudy.screenshots.length > 0 && (
            <div className="case-section">
              <h3>Verified Live Screenshots</h3>
              <div className="case-shots">
                {caseStudy.screenshots.map((shot) => (
                  <figure key={shot.src} className="case-shot">
                    <img src={shot.src} alt={shot.alt} loading="lazy" />
                    <figcaption>{shot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          <div className="case-two-col">
            <div className="case-section">
              <h3>7. Challenges &amp; Learnings</h3>
              <ul className="case-list">
                {caseStudy.challengesAndLearnings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="case-section">
              <h3>8. Future Improvements</h3>
              <ul className="case-list">
                {caseStudy.futureImprovements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="case-actions">
            <a className="pill dark" href={project.github} target="_blank" rel="noopener noreferrer">
              9. GitHub Repository ↗
            </a>
            {project.live ? (
              <a className="pill outline" href={project.live} target="_blank" rel="noopener noreferrer">
                10. Live Demo ↗
              </a>
            ) : (
              <span className="status-pill-inline">
                10. Live Demo: {project.liveStatusLabel ?? 'Deployment Coming Soon'}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
