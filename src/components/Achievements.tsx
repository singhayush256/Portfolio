import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { achievements, allCerts, certGroups } from '../data/portfolio';
import { useModalEscape } from '../hooks/useModalEscape';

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
      id="achievements"
      className="section dark-section"
      aria-labelledby="achievements-heading"
    >
      <div className="section-head">
        <p className="eyebrow">06 / MILESTONES &amp; CREDENTIALS</p>
        <h2 id="achievements-heading">
          Achievements &amp; <i>certifications.</i>
        </h2>
        <p className="section-sub">
          Verified college leadership, technical activities, and {allCerts.length} earned course and training certificates.
        </p>
      </div>

      <div className="achievements-grid" aria-label="Achievements and technical activities">
        {achievements.map((item) => (
          <article className="achievement-card" key={item.title}>
            <p className="eyebrow">{item.context}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
        <article className="achievement-card achievement-upcoming">
          <p className="eyebrow">CONTINUOUS PROGRESS</p>
          <h3>More milestones coming soon</h3>
          <p>
            New hackathons, project releases, and verified technical achievements will be added here as completed.
          </p>
        </article>
      </div>

      <div id="certifications" className="certs-block">
        {certGroups.map((group) => (
          <div className="cert-group" key={group.title}>
            <h3>
              {group.title}
              <span>{group.items.length}</span>
            </h3>
            <div className="cert-grid">
              {group.items.map((cert) => (
                <button
                  type="button"
                  className="cert-card"
                  key={cert.name}
                  onClick={() => setLightbox(allCerts.indexOf(cert))}
                  aria-label={`View certificate: ${cert.name} from ${cert.issuer}`}
                >
                  <div className="cert-thumb">
                    <img src={cert.img} alt={`${cert.name} certificate`} loading="lazy" />
                  </div>
                  <p>{cert.issuer}</p>
                  <h4>{cert.name}</h4>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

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
      </AnimatePresence>
    </section>
  );
}
