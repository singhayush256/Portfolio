import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { education } from '../data/portfolio';
import { useModalEscape } from '../hooks/useModalEscape';
import { EducationCard } from './cards/EducationCard';
import { TimelineCard } from './cards/TimelineCard';

export function Education() {
  const [resultOpen, setResultOpen] = useState(false);
  useModalEscape(resultOpen, () => setResultOpen(false));

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="section-head">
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
        onOpenResult={() => setResultOpen(true)}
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

      <AnimatePresence>
        {resultOpen && (
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label="Ayush Singh 1st year academic result PDF preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="modal-head">
              <b>AYUSH SINGH · 1ST YEAR RESULT (CGPA {education.cgpa})</b>
              <div>
                <a
                  href={education.resultPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open PDF ↗
                </a>
                <a href={education.resultPdf} download="Ayush_Result_1st_Year.pdf">
                  Download ↓
                </a>
                <button type="button" onClick={() => setResultOpen(false)}>
                  Close ×
                </button>
              </div>
            </div>
            <iframe
              title="Ayush Singh 1st Year Result PDF"
              src={education.resultPdf}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
