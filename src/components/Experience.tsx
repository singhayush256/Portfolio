import { experience } from '../data/portfolio';
import { ExperienceCard } from './cards/ExperienceCard';

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="section-head">
        <h2 id="experience-heading">
          College involvement &amp; <i>leadership.</i>
        </h2>
      </div>

      <div className="timeline">
        {experience.map((item, idx) => (
          <ExperienceCard
            key={`${item.organization}-${item.period}`}
            item={item}
            index={idx}
          />
        ))}
      </div>
    </section>
  );
}
