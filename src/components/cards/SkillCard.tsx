import { SkillCategory, SkillItem } from '../../data/portfolio';
import { FloatingCard } from './FloatingCard';

interface SkillCardProps {
  category: SkillCategory;
  visibleItems: SkillItem[];
  selectedSkill: SkillItem | null;
  onSelectSkill: (item: SkillItem) => void;
  index: number;
}

export function SkillCard({
  category,
  visibleItems,
  selectedSkill,
  onSelectSkill,
  index,
}: SkillCardProps) {
  return (
    <FloatingCard
      as="article"
      className="skill-group"
      elevation="md"
      tiltStrength={1.4}
      staggerIndex={index}
    >
      <h3>{category.name}</h3>
      <div className="skill-list">
        {visibleItems.map((item) => {
          const isSelected = selectedSkill?.name === item.name;
          return (
            <button
              key={item.name}
              type="button"
              className={isSelected ? 'selected' : ''}
              onClick={() => onSelectSkill(item)}
              aria-pressed={isSelected}
            >
              {item.name}
              <small className="skill-tier-tag">{item.tier}</small>
              <span aria-hidden="true">↗</span>
            </button>
          );
        })}
      </div>
    </FloatingCard>
  );
}
