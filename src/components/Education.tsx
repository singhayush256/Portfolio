import { education } from '../data/portfolio';
import { EducationCard } from './cards/EducationCard';
import { TimelineCard } from './cards/TimelineCard';

export function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="section-head">
        <p className="eyebrow">04 / EDUCATION</p>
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
