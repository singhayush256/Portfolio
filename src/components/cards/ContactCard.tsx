import { FloatingCard } from './FloatingCard';

interface ContactCardProps {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  index: number;
  actionButton?: {
    text: string;
    onClick: () => void;
  };
}

export function ContactCard({
  label,
  value,
  href,
  external = false,
  index,
  actionButton,
}: ContactCardProps) {
  if (actionButton) {
    return (
      <FloatingCard
        as="article"
        className="contact-item-card"
        elevation="sm"
        tiltStrength={1.6}
        staggerIndex={index}
      >
        <div className="contact-item-top">
          <span className="eyebrow">{label}</span>
          <button
            type="button"
            className="copy-email-btn"
            onClick={actionButton.onClick}
          >
            {actionButton.text}
          </button>
        </div>
        <a className="contact-item-value" href={href}>
          <span>{value}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </FloatingCard>
    );
  }

  return (
    <FloatingCard
      as="a"
      className="contact-item-card"
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      elevation="sm"
      tiltStrength={1.6}
      staggerIndex={index}
    >
      <div className="contact-item-top">
        <span className="eyebrow">{label}</span>
        <span className="contact-item-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
      <span className="contact-item-value">{value}</span>
    </FloatingCard>
  );
}
