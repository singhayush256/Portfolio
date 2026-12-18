import { FloatingCard } from './FloatingCard';

interface TimelineCardProps {
  step: string;
  title: string;
  detail: string;
  index: number;
}

export function TimelineCard({ step, title, detail, index }: TimelineCardProps) {
  return (
    <FloatingCard
      as="article"
      className="academic-step"
      elevation="sm"
      tiltStrength={1.7}
      staggerIndex={index}
    >
      <span className="academic-step-date">{step}</span>
      <b>{title}</b>
      <small>{detail}</small>
    </FloatingCard>
  );
}
