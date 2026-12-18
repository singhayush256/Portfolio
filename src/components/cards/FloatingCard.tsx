import {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  CSSProperties,
  HTMLAttributes,
  PointerEvent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';

type CardElevation = 'sm' | 'md' | 'lg';

interface BaseProps {
  children: ReactNode;
  className?: string;
  elevation?: CardElevation;
  tiltStrength?: number;
  staggerIndex?: number;
  interactive?: boolean;
  reveal?: boolean;
  style?: CSSProperties;
}

type DivCardProps = BaseProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof BaseProps> & {
    as?: 'div';
  };

type ArticleCardProps = BaseProps &
  Omit<HTMLAttributes<HTMLElement>, keyof BaseProps> & {
    as: 'article';
  };

type AnchorCardProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    as: 'a';
  };

type ButtonCardProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    as: 'button';
  };

export type FloatingCardProps =
  | DivCardProps
  | ArticleCardProps
  | AnchorCardProps
  | ButtonCardProps;

const INTERACTIVE_CHILD_SELECTOR = 'input, textarea, select, [data-no-card-tap="true"]';

export function FloatingCard(props: FloatingCardProps) {
  const {
    as = 'div',
    children,
    className = '',
    elevation = 'md',
    tiltStrength = 1.6,
    staggerIndex = 0,
    interactive = true,
    reveal = true,
    style,
    ...rest
  } = props;

  const nodeRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const tapTimerRef = useRef<number | null>(null);
  const [visible, setVisible] = useState(!reveal);
  const [tapped, setTapped] = useState(false);

  useEffect(() => {
    if (!reveal) return;
    const el = nodeRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px 40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reveal]);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current);
    };
  }, []);

  const canTiltMouse = () => {
    if (!interactive || tiltStrength <= 0 || typeof window === 'undefined') return false;
    return (
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  };

  const resetTilt = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    const el = nodeRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !canTiltMouse()) return;
    const el = nodeRef.current;
    if (!el) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      const rotX = (0.5 - py) * (tiltStrength * 2);
      const rotY = (px - 0.5) * (tiltStrength * 2);

      el.style.setProperty('--rx', `${rotX.toFixed(2)}deg`);
      el.style.setProperty('--ry', `${rotY.toFixed(2)}deg`);
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      frameRef.current = null;
    });
  };

  const handlePointerDown = (e: PointerEvent<HTMLElement>) => {
    if (!interactive || e.pointerType === 'mouse') return;
    const target = e.target as HTMLElement | null;
    if (target?.closest(INTERACTIVE_CHILD_SELECTOR)) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    setTapped(true);
    if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current);
    tapTimerRef.current = window.setTimeout(() => {
      setTapped(false);
    }, 260);
  };

  const clearTap = () => {
    if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current);
    tapTimerRef.current = window.setTimeout(() => setTapped(false), 140);
  };

  const mergedClassName = [
    'floating-card',
    `floating-card--${elevation}`,
    interactive ? 'floating-card--interactive' : '',
    reveal ? 'floating-card--reveal' : '',
    visible ? 'is-visible' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const mergedStyle: CSSProperties = {
    ...style,
    ['--stagger-delay' as string]: `${Math.min(staggerIndex, 6) * 45}ms`,
  };

  const commonEvents = {
    className: mergedClassName,
    style: mergedStyle,
    'data-tapped': tapped ? 'true' : undefined,
    onPointerMove: handlePointerMove,
    onPointerLeave: resetTilt,
    onPointerDown: handlePointerDown,
    onPointerUp: clearTap,
    onPointerCancel: clearTap,
  };

  if (as === 'a') {
    const anchorProps = rest as Omit<AnchorCardProps, keyof BaseProps>;
    return (
      <a
        {...anchorProps}
        {...commonEvents}
        ref={(el) => {
          nodeRef.current = el;
        }}
      >
        {children}
      </a>
    );
  }

  if (as === 'button') {
    const buttonProps = rest as Omit<ButtonCardProps, keyof BaseProps>;
    return (
      <button
        {...buttonProps}
        {...commonEvents}
        ref={(el) => {
          nodeRef.current = el;
        }}
      >
        {children}
      </button>
    );
  }

  if (as === 'article') {
    const articleProps = rest as Omit<ArticleCardProps, keyof BaseProps>;
    return (
      <article
        {...articleProps}
        {...commonEvents}
        ref={(el) => {
          nodeRef.current = el;
        }}
      >
        {children}
      </article>
    );
  }

  const divProps = rest as Omit<DivCardProps, keyof BaseProps>;
  return (
    <div
      {...divProps}
      {...commonEvents}
      ref={(el) => {
        nodeRef.current = el;
      }}
    >
      {children}
    </div>
  );
}
