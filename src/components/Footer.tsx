import { FloatingCard } from './cards/FloatingCard';

export function Footer() {
  return (
    <footer className="site-footer">
      <FloatingCard className="footer-card" elevation="md" tiltStrength={0.7}>
        <div className="footer-big">
          THANKS FOR <i>VISITING.</i>
        </div>
        <a className="pill dark" href="#contact">
          Let&apos;s connect ↗
        </a>
        <div className="footer-bottom">
          <span>AYUSH SINGH · PORTFOLIO</span>
          <span>© 2026 · BUILT WITH PURPOSE</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </FloatingCard>
    </footer>
  );
}
