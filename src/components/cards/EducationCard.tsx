import { FloatingCard } from './FloatingCard';

interface EducationCardProps {
  period: string;
  institution: string;
  degree: string;
  university: string;
  cgpa: string;
  expectedGraduation: string;
}

export function EducationCard({
  period,
  institution,
  degree,
  university,
  cgpa,
  expectedGraduation,
}: EducationCardProps) {
  return (
    <FloatingCard as="article" className="education-card" elevation="lg" tiltStrength={1.0}>
      <div>
        <p className="eyebrow">{period}</p>
        <h3>{institution}</h3>
        <p>{degree}</p>
        <p>{university}</p>
      </div>
      <div className="cgpa">
        <strong>{cgpa}</strong>
        <span>CURRENT CGPA</span>
        <small>Expected Graduation · {expectedGraduation}</small>
      </div>
    </FloatingCard>
  );
}
