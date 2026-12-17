import { profile } from '../data/portfolio';

interface ResumeSectionProps {
  onOpenResume: () => void;
}

export function ResumeSection({ onOpenResume }: ResumeSectionProps) {
  return (
    <section id="resume" className="section dark-section" aria-labelledby="resume-heading">
      <div className="section-head">
        <p className="eyebrow">08 / THE ONE-PAGE STORY</p>
        <h2 id="resume-heading">
          Resume &amp; <i>profile.</i>
        </h2>
      </div>

      <div className="resume-row">
        <div>
          <h3>{profile.name}</h3>
          <p>B.Tech CSE (AI &amp; ML) · {profile.title} · GCET, Greater Noida</p>
          <p>Preview the full one-page PDF resume directly in the browser or download a copy.</p>
        </div>
        <div className="actions">
          <button type="button" className="pill dark" onClick={onOpenResume}>
            View Resume ↗
          </button>
          <a
            className="pill outline"
            href={profile.resumePdf}
            download="Ayush_Singh_Resume.pdf"
          >
            Download Resume ↓
          </a>
        </div>
      </div>
    </section>
  );
}
