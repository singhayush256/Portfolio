import { aboutContent, profile } from '../data/portfolio';
import { FloatingCard } from './cards/FloatingCard';

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="about-grid">
        <div className="about-left-col">
          <FloatingCard as="article" className="about-lead-card" elevation="lg" tiltStrength={1.1}>
            <div className="section-head">
              <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
              <h2 id="about-heading">
                Building with curiosity.
                <br />
                <i>Growing through creation.</i>
              </h2>
            </div>
            <p className="about-statement">{aboutContent.statement}</p>
          </FloatingCard>

          <div className="about-focus-grid" aria-label="Primary focus areas">
            {aboutContent.focusIndicators.map((item, idx) => (
              <FloatingCard
                key={item.num}
                as="article"
                className="about-focus-card"
                elevation="sm"
                tiltStrength={2.0}
                staggerIndex={idx}
              >
                <span className="eyebrow">{item.num}</span>
                <b>{item.label}</b>
              </FloatingCard>
            ))}
          </div>
        </div>

        <FloatingCard
          as="article"
          className="about-details-card"
          elevation="md"
          tiltStrength={1.1}
          staggerIndex={1}
        >
          <div className="about-details">
            {aboutContent.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="about-meta-strip">
            <span>Originally from {profile.hometown}</span>
            <span>Studying in Greater Noida</span>
          </div>
        </FloatingCard>
      </div>
    </section>
  );
}
