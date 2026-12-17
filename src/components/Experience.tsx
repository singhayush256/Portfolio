import { experience } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="section light-section" aria-labelledby="experience-heading">
      <div className="section-head">
        <p className="eyebrow">05 / EXPERIENCE &amp; LEADERSHIP</p>
        <h2 id="experience-heading">
          College involvement &amp; <i>leadership.</i>
        </h2>
      </div>

      <div className="timeline">
        {experience.map((item) => (
          <article key={`${item.organization}-${item.period}`}>
            <time>{item.period}</time>
            <div>
              <h3>{item.organization}</h3>
              <p className="role">{item.role}</p>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
