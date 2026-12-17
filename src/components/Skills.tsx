import { useState } from 'react';
import { SkillItem, SkillTier, skillCategories } from '../data/portfolio';

const TIERS: Array<'All' | SkillTier> = [
  'All',
  'Hands-on Experience',
  'Familiar With',
  'Currently Learning',
];

export function Skills() {
  const [activeTier, setActiveTier] = useState<'All' | SkillTier>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  return (
    <section id="skills" className="section light-section" aria-labelledby="skills-heading">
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
        {skillCategories.map((category) => {
          const visibleItems =
            activeTier === 'All'
              ? category.items
              : category.items.filter((item) => item.tier === activeTier);

          if (visibleItems.length === 0) return null;

          return (
            <div className="skill-group" key={category.name}>
              <h3>{category.name}</h3>
              <div className="skill-list">
                {visibleItems.map((item) => {
                  const isSelected = selectedSkill?.name === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      className={isSelected ? 'selected' : ''}
                      onClick={() => setSelectedSkill(isSelected ? null : item)}
                      aria-pressed={isSelected}
                    >
                      {item.name}
                      <small className="skill-tier-tag">{item.tier}</small>
                      <span aria-hidden="true">↗</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {selectedSkill && (
        <div className="skill-evidence" role="region" aria-live="polite" aria-label="Selected skill details">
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
        </div>
      )}
    </section>
  );
}
