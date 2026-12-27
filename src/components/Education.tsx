import { education } from '../data/portfolio';
import { EducationCard } from './cards/EducationCard';
import { TimelineCard } from './cards/TimelineCard';

interface EducationProps {
  onOpenResult: () => void;
}

export function Education({ onOpenResult }: EducationProps) {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="section-head">
        <h2 id="education-heading">
          The academic <i>foundation.</i>
        </h2>
      </div>

      <EducationCard
        period={education.period}
        institution={education.institution}
        degree={education.degree}
        university={education.university}
        cgpa={education.cgpa}
        expectedGraduation={education.expectedGraduation}
        onOpenResult={onOpenResult}
      />

      <div className="academic-timeline" aria-label="Academic progression timeline">
        {education.timeline.map((step, idx) => (
          <TimelineCard
            key={step.step}
            step={step.step}
            title={step.title}
            detail={step.detail}
            index={idx}
          />
        ))}
      </div>
    </section>
  );
}
