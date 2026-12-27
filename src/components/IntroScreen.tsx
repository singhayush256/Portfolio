import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import introPortraitSrc from '../assets/ayush-intro-portrait.webp';
import { useModalEscape } from '../hooks/useModalEscape';

interface IntroScreenProps {
  onDismiss: () => void;
}

const PORTFOLIO_LETTERS = 'PORTFOLIO'.split('');

/**
 * Renders the animated dark forest-green editorial opening screen:
 * dark green backdrop + portrait enter first, "PORTFOLIO" reveals letter by letter,
 * and "Enter Portfolio" + "Skip Intro" appear only after the word animation finishes.
 */
export function IntroScreen({ onDismiss }: IntroScreenProps) {
  const prefersReduced = useReducedMotion();
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 760px)').matches : false,
  );
  const [wordComplete, setWordComplete] = useState<boolean>(() => Boolean(prefersReduced));
  const [exitMode, setExitMode] = useState<'idle' | 'entering' | 'skipping'>('idle');
  const dismissedRef = useRef(false);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 760px)');
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const letterStartMs = isMobileViewport ? 220 : 280;
  const letterStepMs = isMobileViewport ? 205 : 230;
  const wordFinishMs = letterStartMs + (PORTFOLIO_LETTERS.length - 1) * letterStepMs + 340;

  useEffect(() => {
    if (prefersReduced) {
      setWordComplete(true);
      return;
    }
    const timer = window.setTimeout(() => setWordComplete(true), wordFinishMs);
    return () => window.clearTimeout(timer);
  }, [prefersReduced, wordFinishMs]);

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  const finalizeDismiss = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    onDismiss();
  };

  const handleEnterPortfolio = () => {
    if (dismissedRef.current || exitMode !== 'idle') return;
    if (prefersReduced) {
      finalizeDismiss();
      return;
    }
    setExitMode('entering');
    fallbackTimerRef.current = window.setTimeout(finalizeDismiss, 700);
  };

  const handleSkipIntro = () => {
    if (dismissedRef.current || exitMode !== 'idle') return;
    setExitMode('skipping');
    finalizeDismiss();
  };

  useModalEscape(true, handleSkipIntro);

  const isEntering = exitMode === 'entering';

  return (
    <motion.div
      className="intro-screen"
      role="dialog"
      aria-modal="true"
      aria-label="Ayush Singh — Portfolio opening screen"
      initial={{ opacity: 1, scale: 1 }}
      animate={
        isEntering
          ? { opacity: 0, scale: 1.035, pointerEvents: 'none' }
          : { opacity: 1, scale: 1 }
      }
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, transition: { duration: 0.2 } }}
      transition={{
        duration: 0.62,
        ease: [0.22, 1, 0.36, 1],
      }}
      onAnimationComplete={() => {
        if (isEntering) finalizeDismiss();
      }}
    >
      <div className="intro-poster">
        <motion.p
          className="intro-author-name"
          initial={prefersReduced ? false : { opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          AYUSH SINGH
        </motion.p>

        {/* Layer 1: Solid cream PORTFOLIO revealing letter by letter behind portrait */}
        <svg
          className="intro-portfolio-svg intro-portfolio-back"
          viewBox="0 0 1450 430"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <g transform="translate(725 404) scale(1.01, 1.44)">
            <text
              x="0"
              y="0"
              textAnchor="middle"
              className="intro-portfolio-word intro-portfolio-word--solid"
            >
              {PORTFOLIO_LETTERS.map((letter, index) => (
                <tspan
                  key={`solid-${index}`}
                  className="intro-portfolio-letter"
                  style={{ animationDelay: `${letterStartMs + index * letterStepMs}ms` }}
                >
                  {letter}
                </tspan>
              ))}
            </text>
          </g>
        </svg>

        {/* Layer 2: Original high-resolution transparent portrait */}
        <motion.div
          className="intro-hi-portrait-wrap"
          initial={prefersReduced ? false : { opacity: 0, scale: 1.02, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            className="intro-hi-portrait"
            src={introPortraitSrc}
            alt="Portrait of Ayush Singh"
            width={485}
            height={1022}
            fetchPriority="high"
          />
        </motion.div>

        {/* Layer 3: Hollow outline cream PORTFOLIO layered over portrait in sync */}
        <svg
          className="intro-portfolio-svg intro-portfolio-front"
          viewBox="0 0 1450 430"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <g transform="translate(725 404) scale(1.01, 1.44)">
            <text
              x="0"
              y="0"
              textAnchor="middle"
              vectorEffect="non-scaling-stroke"
              className="intro-portfolio-word intro-portfolio-word--outline"
            >
              {PORTFOLIO_LETTERS.map((letter, index) => (
                <tspan
                  key={`outline-${index}`}
                  className="intro-portfolio-letter"
                  style={{ animationDelay: `${letterStartMs + index * letterStepMs}ms` }}
                >
                  {letter}
                </tspan>
              ))}
            </text>
          </g>
        </svg>

        {/* Appears only once the full PORTFOLIO animation finishes */}
        <AnimatePresence>
          {wordComplete && (
            <motion.div
              className="intro-entry-cta"
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                className="intro-enter-btn"
                onClick={handleEnterPortfolio}
                disabled={exitMode !== 'idle'}
              >
                Enter Portfolio ↗
              </button>
              <button
                type="button"
                className="intro-skip-link"
                onClick={handleSkipIntro}
                disabled={exitMode !== 'idle'}
              >
                Skip Intro
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <h1 className="sr-only">Ayush Singh — Portfolio</h1>
      </div>
    </motion.div>
  );
}
