import { FloatingCard } from './FloatingCard';

interface EducationCardProps {
  period: string;
  institution: string;
  degree: string;
  university: string;
  cgpa: string;
  expectedGraduation: string;
  onOpenResult: () => void;
}

export function EducationCard({
  period,
  institution,
  degree,
  university,
  cgpa,
  expectedGraduation,
  onOpenResult,
}: EducationCardProps) {
  return (
    <FloatingCard as="article" className="education-card" elevation="lg" tiltStrength={1.0}>
      <div>
        <p className="eyebrow">{period}</p>
        <h3>{institution}</h3>
        <p className="education-affiliation">Affiliated: {university}</p>
        <p>{degree}</p>
      </div>
      <div className="cgpa">
        <strong>{cgpa}</strong>
        <span>CURRENT CGPA</span>
        <small>Expected Graduation · {expectedGraduation}</small>
        <button
          type="button"
          className="pill outline result-view-btn"
          onClick={onOpenResult}
        >
          View Result ↗
        </button>
      </div>
    </FloatingCard>
  );
}
