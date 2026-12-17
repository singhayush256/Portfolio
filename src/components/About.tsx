import { aboutContent } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="section light-section" aria-labelledby="about-heading">
      <div className="about-grid">
        <div className="about-left">
          <div className="section-head">
            <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
            <h2 id="about-heading">
              Building with curiosity.
              <br />
              <i>Growing through creation.</i>
            </h2>
          </div>
          <p className="about-statement">{aboutContent.statement}</p>
        </div>

        <div className="about-details">
          {aboutContent.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="mini-facts" aria-label="Primary focus areas">
            {aboutContent.focusIndicators.map((item) => (
              <span key={item.num}>
                <b>{item.num}</b> — {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
