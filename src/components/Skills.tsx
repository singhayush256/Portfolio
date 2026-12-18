import { useState } from 'react';
import { SkillItem, SkillTier, skillCategories } from '../data/portfolio';
import { FloatingCard } from './cards/FloatingCard';
import { SkillCard } from './cards/SkillCard';

const TIERS: Array<'All' | SkillTier> = [
  'All',
  'Hands-on Experience',
  'Familiar With',
  'Currently Learning',
];

export function Skills() {
  const [activeTier, setActiveTier] = useState<'All' | SkillTier>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const visibleCategories = skillCategories
    .map((category) => ({
      category,
      visibleItems:
        activeTier === 'All'
          ? category.items
          : category.items.filter((item) => item.tier === activeTier),
    }))
    .filter((entry) => entry.visibleItems.length > 0);

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="section-head">
        <p className="eyebrow">03 / TOOLS OF THE TRADE</p>
        <h2 id="skills-heading">
          Skills &amp; <i>technologies.</i>
        </h2>
        <p className="section-sub">
          Grouped by domain and honest experience level. Select any technology to inspect where I've applied it.
        </p>
      </div>

      <div className="skill-filters" role="group" aria-label="Filter skills by experience level">
        {TIERS.map((tier) => (
          <button
            key={tier}
            type="button"
            className={`filter-pill${activeTier === tier ? ' active' : ''}`}
            onClick={() => setActiveTier(tier)}
            aria-pressed={activeTier === tier}
          >
            {tier}
          </button>
        ))}
      </div>

      <div className="skill-groups">
        {visibleCategories.map((entry, idx) => (
          <SkillCard
            key={entry.category.name}
            category={entry.category}
            visibleItems={entry.visibleItems}
            selectedSkill={selectedSkill}
            onSelectSkill={(item) =>
              setSelectedSkill((prev) => (prev?.name === item.name ? null : item))
            }
            index={idx}
          />
        ))}
      </div>

      {selectedSkill && (
        <FloatingCard
          className="skill-evidence"
          elevation="md"
          tiltStrength={0.9}
          role="region"
          aria-live="polite"
          aria-label="Selected skill details"
        >
          <button
            type="button"
            onClick={() => setSelectedSkill(null)}
            aria-label="Close skill details"
          >
            ×
          </button>
          <div className="skill-evidence-head">
            <b>{selectedSkill.name}</b>
            <span className="skill-evidence-tier">{selectedSkill.tier}</span>
          </div>
          <p>{selectedSkill.usage}</p>
        </FloatingCard>
      )}
    </section>
  );
}
