import { profile } from '../data/portfolio';
import { FloatingCard } from './cards/FloatingCard';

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
          <a className="pill outline" href="#projects">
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
            href={profile.leetcode}
            target="_blank"
            rel="noopener noreferrer"
          >
            LeetCode ↗
          </a>
          <span className="actions-break" aria-hidden="true" />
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

        <div className="hero-highlights" aria-label="Quick profile highlights">
          <FloatingCard className="hero-mini-card" elevation="sm" tiltStrength={2.0} staggerIndex={0}>
            <span className="eyebrow">CURRENT FOCUS</span>
            <b>Full-Stack, AI/ML &amp; DSA</b>
          </FloatingCard>
          <FloatingCard className="hero-mini-card" elevation="sm" tiltStrength={2.0} staggerIndex={1}>
            <span className="eyebrow">EDUCATION · GCET</span>
            <b>B.Tech CSE (AI &amp; ML) · 8.205 CGPA</b>
          </FloatingCard>
        </div>
      </div>

      <div className="hero-photo">
        <FloatingCard
          as="article"
          className="hero-profile-card"
          elevation="lg"
          tiltStrength={1.5}
          staggerIndex={1}
        >
          <div className="photo-frame">
            <img
              src="/assets/ayush-cutout-900.webp"
              srcSet="/assets/ayush-cutout-480.webp 480w, /assets/ayush-cutout-900.webp 900w"
              sizes="(max-width:700px) 80vw, 380px"
              alt="Portrait of Ayush Singh, Aspiring Software Engineer"
              width={900}
              height={935}
              fetchPriority="high"
            />
          </div>
          <div className="hero-profile-caption">
            <span className="eyebrow">BASED IN GREATER NOIDA</span>
            <b>B.Tech CSE (AI &amp; ML) · 2025–2029</b>
          </div>
        </FloatingCard>
      </div>
    </section>
  );
}
