import { profile } from '../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="eyebrow">ASPIRING SOFTWARE ENGINEER · GREATER NOIDA, INDIA</p>
        <h1 id="hero-heading">
          Hello, I&apos;m
          <br />
          <span>Ayush Singh.</span>
        </h1>
        <h2>Aspiring Software Engineer</h2>
        <p className="lead">
          Exploring technology, building projects and solving real-world problems.
        </p>
        <div className="status" aria-label="Availability">
          <span>Open to Internship Opportunities</span>
          <span>Open to Collaboration</span>
        </div>
        <div className="actions">
          <a className="pill dark" href="#projects">
            View My Projects ↗
          </a>
          <a
            className="pill outline"
            href={profile.resumePdf}
            download="Ayush_Singh_Resume.pdf"
          >
            Download Resume ↓
          </a>
          <button type="button" className="pill outline" onClick={onOpenResume}>
            Preview Resume
          </button>
          <a
            className="pill outline"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
          <a
            className="pill outline"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
          <a className="pill outline" href="#contact">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-photo">
        <div className="photo-frame">
          <img
            src="/assets/ayush-cutout-900.webp"
            srcSet="/assets/ayush-cutout-480.webp 383w, /assets/ayush-cutout-900.webp 680w"
            sizes="(max-width:700px) 80vw, 380px"
            alt="Portrait of Ayush Singh, Aspiring Software Engineer"
            width={680}
            height={852}
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
