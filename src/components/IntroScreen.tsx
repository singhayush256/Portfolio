import { motion } from 'framer-motion';
import { useModalEscape } from '../hooks/useModalEscape';

interface IntroScreenProps {
  onDismiss: () => void;
}

/**
 * Displays the dark entrance splash screen before fading into the light portfolio.
 */
export function IntroScreen({ onDismiss }: IntroScreenProps) {
  useModalEscape(true, onDismiss);

  return (
    <motion.div
      className="intro-screen"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <p className="eyebrow">A PERSONAL PORTFOLIO</p>
      <h1>
        AYUSH
        <br />
        <span>SINGH</span>
      </h1>
      <div className="loader" aria-hidden="true">
        <i />
      </div>
      <button type="button" className="pill light" onClick={onDismiss}>
        Enter Portfolio ↗
      </button>
      <button type="button" className="skip" onClick={onDismiss}>
        Skip intro
      </button>
    </motion.div>
  );
}
