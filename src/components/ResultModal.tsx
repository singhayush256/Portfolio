import { motion } from 'framer-motion';
import { education } from '../data/portfolio';
import { useModalEscape } from '../hooks/useModalEscape';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Full-viewport modal displaying Ayush Singh's official 1st-year AKTU result PDF
 * with Download and Close controls matching the Resume viewer.
 */
export function ResultModal({ isOpen, onClose }: ResultModalProps) {
  useModalEscape(isOpen, onClose);

  if (!isOpen) return null;

  return (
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
        <b>AYUSH SINGH · RESULT</b>
        <div>
          <a href={education.resultPdf} download="Ayush_Result_1st_Year.pdf">
            Download ↓
          </a>
          <button type="button" onClick={onClose}>
            Close ×
          </button>
        </div>
      </div>
      <iframe title="Ayush Singh 1st Year Result PDF" src={education.resultPdf} />
    </motion.div>
  );
}
