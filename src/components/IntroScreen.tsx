import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useModalEscape } from '../hooks/useModalEscape';

interface IntroScreenProps {
  onDismiss: () => void;
}

type ExitMode = 'idle' | 'enter' | 'skip';

/**
 * Displays the multi-layered dark cinematic intro combining the emerald-lit backdrop,
 * real HTML typography/controls, and transparent-background portrait cutout.
 */
export function IntroScreen({ onDismiss }: IntroScreenProps) {
  const [exitMode, setExitMode] = useState<ExitMode>('idle');
  const prefersReduced = useReducedMotion();

  const triggerExit = (mode: 'enter' | 'skip') => {
    if (exitMode !== 'idle') return;
    if (prefersReduced) {
      onDismiss();
      return;
    }
    setExitMode(mode);
  };

  useModalEscape(true, () => triggerExit('skip'));

  const isEntering = exitMode === 'enter';
  const isSkipping = exitMode === 'skip';
  const exitDuration = isSkipping ? 0.22 : 0.62;

  return (
    <motion.div
      className="intro-screen"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction — Ayush Singh"
      initial={{ opacity: 1 }}
      animate={{ opacity: exitMode === 'idle' ? 1 : 0 }}
      transition={{
        duration: exitDuration,
        delay: isEntering ? 0.14 : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      onAnimationComplete={() => {
        if (exitMode !== 'idle') onDismiss();
      }}
    >
      <h1 className="sr-only">Portfolio — Ayush Singh</h1>

      <motion.div
        className="intro-bg-wrap"
        aria-hidden="true"
        initial={{ scale: 1, opacity: 1 }}
        animate={
          isEntering
            ? { scale: 1.09, opacity: 0.15 }
            : isSkipping
              ? { opacity: 0 }
              : { scale: 1, opacity: 1 }
        }
        transition={{ duration: isSkipping ? 0.2 : 0.68, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          className="intro-bg-img"
          src="/assets/intro-bg.webp"
          alt=""
          width={1504}
          height={900}
          fetchPriority="high"
        />
      </motion.div>

      <div className="intro-stage">
        <motion.span
          className="intro-name intro-name-first"
          initial={{ opacity: 0, x: -18 }}
          animate={
            isEntering
              ? { opacity: 0, x: -34 }
              : isSkipping
                ? { opacity: 0 }
                : { opacity: 1, x: 0 }
          }
          transition={{ duration: isSkipping ? 0.18 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          AYUSH
        </motion.span>

        <motion.div
          className="intro-cta-group"
          initial={{ opacity: 0, y: 12 }}
          animate={
            isEntering
              ? { opacity: 0, y: 20, scale: 0.96 }
              : isSkipping
                ? { opacity: 0 }
                : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: isSkipping ? 0.18 : 0.52, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            className="intro-enter-btn"
            onClick={() => triggerExit('enter')}
          >
            Enter Portfolio ↗
          </button>
          <button
            type="button"
            className="intro-skip-btn"
            onClick={() => triggerExit('skip')}
          >
            Skip Intro
          </button>
        </motion.div>

        <motion.div
          className="intro-portrait-wrap"
          initial={{ opacity: 0, y: 16 }}
          animate={
            isEntering
              ? { opacity: 0, scale: 1.05, y: 18 }
              : isSkipping
                ? { opacity: 0 }
                : { opacity: 1, scale: 1, y: 0 }
          }
          transition={{ duration: isSkipping ? 0.18 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            className="intro-portrait"
            src="/assets/intro-portrait.webp"
            alt="Portrait of Ayush Singh"
            width={454}
            height={900}
            fetchPriority="high"
          />
        </motion.div>

        <motion.span
          className="intro-name intro-name-last"
          initial={{ opacity: 0, x: 18 }}
          animate={
            isEntering
              ? { opacity: 0, x: 34 }
              : isSkipping
                ? { opacity: 0 }
                : { opacity: 1, x: 0 }
          }
          transition={{ duration: isSkipping ? 0.18 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          SINGH
        </motion.span>
      </div>
    </motion.div>
  );
}
