import { ExperienceItem } from '../../data/portfolio';
import { FloatingCard } from './FloatingCard';

interface ExperienceCardProps {
  item: ExperienceItem;
  index: number;
}

export function ExperienceCard({ item, index }: ExperienceCardProps) {
  return (
    <FloatingCard
      as="article"
      className="experience-card"
      elevation="md"
      tiltStrength={1.3}
      staggerIndex={index}
    >
      <time>{item.period}</time>
      <div>
        <h3>{item.organization}</h3>
        <p className="role">{item.role}</p>
        <p>{item.description}</p>
      </div>
    </FloatingCard>
  );
}
