import { aboutContent, profile } from '../data/portfolio';
import { FloatingCard } from './cards/FloatingCard';

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="about-grid">
        <FloatingCard as="article" className="about-profile-card" elevation="lg" tiltStrength={1.2}>
          <div className="about-full-frame">
            <img
              src="/assets/ayush-about-full.webp"
              srcSet="/assets/ayush-about-480.webp 360w, /assets/ayush-about-full.webp 485w"
              sizes="(max-width:760px) 300px, 340px"
              alt="Full-body portrait of Ayush Singh in black suit and white shirt"
              width={485}
              height={1500}
              loading="lazy"
            />
          </div>
          <div className="about-identity">
            <h2 id="about-heading" className="about-profile-name">
              AYUSH SINGH
            </h2>
            <p className="about-profile-role">ASPIRING SOFTWARE ENGINEER</p>
          </div>
        </FloatingCard>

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
