import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useModalEscape } from '../hooks/useModalEscape';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useModalEscape(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <motion.div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-label="Ayush Singh resume PDF preview"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="modal-head">
        <b>AYUSH SINGH · RESUME</b>
        <div>
          <a href={profile.resumePdf} download="Ayush_Singh_Resume.pdf">
            Download ↓
          </a>
          <button type="button" onClick={onClose}>
            Close ×
          </button>
        </div>
      </div>
      <iframe title="Ayush Singh Resume PDF" src={profile.resumePdf} />
    </motion.div>
  );
}
