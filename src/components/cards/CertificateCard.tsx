import { Cert } from '../../data/portfolio';
import { FloatingCard } from './FloatingCard';

interface CertificateCardProps {
  cert: Cert;
  index: number;
  onOpen: () => void;
}

export function CertificateCard({ cert, index, onOpen }: CertificateCardProps) {
  return (
    <FloatingCard
      as="article"
      className="cert-card"
      elevation="sm"
      tiltStrength={1.8}
      staggerIndex={index % 4}
    >
      <button
        type="button"
        className="cert-trigger"
        onClick={onOpen}
        aria-label={`View certificate: ${cert.name} (${cert.issuer})`}
      >
        <div className="cert-thumb">
          <img src={cert.img} alt={`${cert.issuer} — ${cert.name}`} loading="lazy" />
        </div>
        <p className="cert-issuer">{cert.issuer}</p>
        <h4>{cert.name}</h4>
      </button>

      <div className="cert-card-actions">
        <button type="button" className="cert-action-btn" onClick={onOpen}>
          View Certificate ↗
        </button>
        {cert.pdf && (
          <a
            className="cert-download-link"
            href={cert.pdf}
            download
            aria-label={`Download PDF for ${cert.name}`}
          >
            PDF ↓
          </a>
        )}
      </div>
    </FloatingCard>
  );
}
