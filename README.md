# Ayush Singh — Software Engineering Portfolio

Personal portfolio of **Ayush Singh** — Aspiring Software Engineer | Full-Stack Development | AI & Machine Learning.

- **Live Website:** [portfolio-nu-bice-44.vercel.app](https://portfolio-nu-bice-44.vercel.app/)
- **GitHub Profile:** [github.com/singhayush256](https://github.com/singhayush256)

---

## Screenshots

### Hero & About (Desktop)
![Hero and About section](docs/screenshots/hero-desktop.png)

### Featured Projects (Desktop)
![Featured Projects section](docs/screenshots/projects-desktop.png)

### Mobile View
![Mobile Hero view](docs/screenshots/hero-mobile.png)

---

## Features

- **Hero & Intro Sequence:** Minimal dark green-black, off-white, and mint UI with accessible intro dismissal (`Enter Portfolio` / `Skip intro`), primary CTAs, and direct resume download/preview.
- **About:** Two-column overview with focus indicators (`01 — Full-Stack Development`, `02 — AI & Machine Learning`, `03 — Continuous Learning`).
- **Featured Projects & Interactive Case Studies:**
  - **MediNexa — AI-Powered Healthcare Management Platform:** Live demo ([medinexa-medicalweb.vercel.app](https://medinexa-medicalweb.vercel.app/)), repository ([singhayush256/MediNexa](https://github.com/singhayush256/MediNexa)), real screenshots, and a 10-part case study with verified system architecture.
  - **ResearchMind AI — AI Research Intelligence Platform:** Repository ([singhayush256/ResearchMind](https://github.com/singhayush256/ResearchMind)), `Deployment Coming Soon` status, and a 10-part case study detailing its FastAPI, PostgreSQL, Qdrant, BGE, and LangGraph RAG architecture.
- **Skills Matrix:** Organized across Programming, Frontend, Backend, AI/ML, and Databases/Tools with experience-level filtering (`Hands-on Experience`, `Familiar With`, `Currently Learning`) and usage notes.
- **Education & Semester Results:** Galgotias College of Engineering & Technology (AKTU, B.Tech CSE AI & ML, expected 2029), CGPA `8.205`, academic timeline, Semester 1 (`8.32 SGPA`) & Semester 2 (`8.09 SGPA`), and semester marksheet preview slots.
- **Experience, Leadership & Achievements:** `theHackBase — GCET` (`Member 2025–26`, `Coordinator 2026–present`), `StageX` (`Member 2025–2027`), GCET Summer Internship Program (`Cloud & Generative AI`), and 16 verified certificates with an accessible keyboard lightbox.
- **Live GitHub Activity:** Fetches public repositories from the unauthenticated GitHub REST API with a verified fallback snapshot when rate-limited or offline.
- **Resume & Contact:** Embedded PDF resume viewer & download (`Ayush_Singh_Resume.pdf`), validated contact form with honeypot spam guard and honest `mailto:` fallback + one-click email copy.
- **SEO & Accessibility:** Canonical link, Open Graph & Twitter card preview (`public/assets/og-image.png`), JSON-LD `Person` & `WebSite` schema, skip link, ARIA landmarks/dialogs, Escape-key modal dismissal, and `prefers-reduced-motion` support.

---

## Tech Stack

- **Frontend:** React 18, TypeScript 5, Vite 6, Framer Motion, Tailwind CSS v4
- **Typography:** Manrope, DM Sans, DM Mono
- **Deployment:** Vercel (`vercel.json` security headers & static asset caching)

---

## Local Development

```bash
npm install
npm run dev
```

### Typecheck & Production Build

```bash
npx tsc -b --noEmit
npm run build
npm run preview
```

---

## Deployment

Configured for automatic static Vite deployment on Vercel (`dist/` output directory) via `vercel.json` with security headers (`X-Content-Type-Options`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`) and immutable asset caching under `/assets/*`.

### Contact Form Delivery Note

The portfolio runs as a static frontend on Vercel without exposed mail credentials. Submitting the contact form validates inputs client-side and opens the visitor's default email client (`mailto:`) pre-filled with the message, alongside a one-click **Copy email** option.

---

## Contact

- **Email:** [singhayushsingh055@gmail.com](mailto:singhayushsingh055@gmail.com)
- **LinkedIn:** [linkedin.com/in/ayush-singh-209866428](https://www.linkedin.com/in/ayush-singh-209866428)
- **GitHub:** [github.com/singhayush256](https://github.com/singhayush256)
- **Instagram:** [instagram.com/ayushsingh_256](https://www.instagram.com/ayushsingh_256/)

---

## GitHub Metadata Suggestions

- **Repository Description:** `Personal portfolio of Ayush Singh — Aspiring Software Engineer | Full-Stack Development | AI & ML.`
- **Topics:** `portfolio`, `react`, `typescript`, `vite`, `software-engineer`, `artificial-intelligence`, `machine-learning`, `web-development`
