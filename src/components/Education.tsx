import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SemesterResult, education } from '../data/portfolio';
import { useModalEscape } from '../hooks/useModalEscape';
import { EducationCard } from './cards/EducationCard';
import { FloatingCard } from './cards/FloatingCard';
import { TimelineCard } from './cards/TimelineCard';

export function Education() {
  const [selectedMarksheet, setSelectedMarksheet] = useState<SemesterResult | null>(null);
  useModalEscape(selectedMarksheet !== null, () => setSelectedMarksheet(null));

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="section-head">
        <p className="eyebrow">04 / EDUCATION</p>
        <h2 id="education-heading">
          The academic <i>foundation.</i>
        </h2>
      </div>

      <EducationCard
        period={education.period}
        institution={education.institution}
        degree={education.degree}
        university={education.university}
        cgpa={education.cgpa}
        expectedGraduation={education.expectedGraduation}
      />

      <div className="academic-timeline" aria-label="Academic progression timeline">
        {education.timeline.map((step, idx) => (
          <TimelineCard
            key={step.step}
            step={step.step}
            title={step.title}
            detail={step.detail}
            index={idx}
          />
        ))}
      </div>

      <div id="results" className="results-grid">
        {education.semesters.map((sem, idx) => (
          <FloatingCard
            key={sem.id}
            as="article"
            className="result-card"
            elevation="md"
            tiltStrength={1.5}
            staggerIndex={idx}
          >
            <div className="result-top">
              <p>{sem.semester}</p>
              <small className="result-status">{sem.status}</small>
            </div>
            <strong>{sem.sgpa}</strong>
            <span>SGPA</span>
            <button
              type="button"
              className="marksheet-btn"
              onClick={() => setSelectedMarksheet(sem)}
            >
              Marksheet Preview ↗
            </button>
          </FloatingCard>
        ))}
      </div>

      <AnimatePresence>
        {selectedMarksheet && (
          <motion.div
            className="case-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="marksheet-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMarksheet(null)}
          >
            <div className="marksheet-modal-panel" onClick={(e) => e.stopPropagation()}>
              <div className="case-modal-head">
                <div>
                  <p className="eyebrow">{education.shortInstitution}</p>
                  <h2 id="marksheet-title">
                    {selectedMarksheet.semester} · {selectedMarksheet.sgpa} SGPA
                  </h2>
                </div>
                <button
                  type="button"
                  className="case-close"
                  onClick={() => setSelectedMarksheet(null)}
                  aria-label="Close marksheet preview"
                >
                  Close ×
                </button>
              </div>
              <div className="marksheet-body">
                {selectedMarksheet.marksheetUrl ? (
                  <iframe
                    title={`${selectedMarksheet.semester} Marksheet`}
                    src={selectedMarksheet.marksheetUrl}
                  />
                ) : (
                  <div className="marksheet-placeholder">
                    <p className="eyebrow">MARKSHEET PREVIEW SLOT</p>
                    <h3>
                      {selectedMarksheet.semester} — Verified SGPA: {selectedMarksheet.sgpa}
                    </h3>
                    <p>{selectedMarksheet.marksheetNote}</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
