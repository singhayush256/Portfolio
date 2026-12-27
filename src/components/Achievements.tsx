import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { allCerts, certGroups } from '../data/portfolio';
import { useModalEscape } from '../hooks/useModalEscape';
import { CertificateCard } from './cards/CertificateCard';

export function Achievements() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const currentCert = lightbox !== null ? allCerts[lightbox] : null;

  useModalEscape(lightbox !== null, () => setLightbox(null));

  useEffect(() => {
    if (lightbox === null) return;
    const total = allCerts.length;
    const onArrow = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setLightbox((prev) => (prev === null ? null : (prev + 1) % total));
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) => (prev === null ? null : (prev - 1 + total) % total));
      }
    };
    window.addEventListener('keydown', onArrow);
    return () => window.removeEventListener('keydown', onArrow);
  }, [lightbox]);

  return (
    <section
      id="certifications"
      className="section"
      aria-labelledby="certifications-heading"
    >
      <div className="section-head">
        <h2 id="certifications-heading">
          Certificates &amp; <i>learning.</i>
        </h2>
        <p className="section-sub">
          {allCerts.length} certificates, grouped by relevance. Click any certificate to view it.
        </p>
      </div>

      <div className="certs-block">
        {certGroups.map((group) => (
          <div className="cert-group" key={group.title}>
            <h3>
              {group.title}
              <span>{group.items.length}</span>
            </h3>
            <div className="cert-grid">
              {group.items.map((cert, index) => (
                <CertificateCard
                  key={cert.name}
                  cert={cert}
                  index={index}
                  onOpen={() => setLightbox(allCerts.indexOf(cert))}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {currentCert && lightbox !== null && (
              <motion.div
                className="lightbox"
                role="dialog"
                aria-modal="true"
                aria-label={`${currentCert.name} certificate preview`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightbox(null)}
              >
                <div className="lightbox-head" onClick={(e) => e.stopPropagation()}>
                  <div>
                    <small>
                      {currentCert.issuer} · {lightbox + 1} / {allCerts.length}
                    </small>
                    <b>{currentCert.name}</b>
                  </div>
                  <div>
                    {currentCert.pdf && (
                      <a href={currentCert.pdf} download>
                        Download PDF ↓
                      </a>
                    )}
                    <a href={currentCert.img} target="_blank" rel="noopener noreferrer">
                      Open image ↗
                    </a>
                    <button type="button" onClick={() => setLightbox(null)}>
                      Close ×
                    </button>
                  </div>
                </div>
                <div className="lightbox-body">
                  <button
                    type="button"
                    className="lb-nav"
                    aria-label="Previous certificate"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightbox((lightbox - 1 + allCerts.length) % allCerts.length);
                    }}
                  >
                    ‹
                  </button>
                  <img
                    src={currentCert.img}
                    alt={`${currentCert.name} certificate`}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <button
                    type="button"
                    className="lb-nav"
                    aria-label="Next certificate"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightbox((lightbox + 1) % allCerts.length);
                    }}
                  >
                    ›
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
