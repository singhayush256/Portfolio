import { Project, projects } from '../data/portfolio';
import { ProjectCard } from './cards/ProjectCard';

interface ProjectsProps {
  onSelectCaseStudy: (project: Project) => void;
}

export function Projects({ onSelectCaseStudy }: ProjectsProps) {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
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
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index * 2}
            onSelectCaseStudy={onSelectCaseStudy}
          />
        ))}
      </div>
    </section>
  );
}
