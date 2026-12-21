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
    tiltStrength: _tiltStrength,
    staggerIndex = 0,
    interactive = true,
    reveal = true,
    style,
    ...rest
  } = props;

  const nodeRef = useRef<HTMLElement | null>(null);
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
    if (rect.top < window.innerHeight * 0.98) {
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
      if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current);
    };
  }, []);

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
    }, 240);
  };

  const clearTap = () => {
    if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current);
    tapTimerRef.current = window.setTimeout(() => setTapped(false), 120);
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
