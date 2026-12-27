import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { GitHubActivity } from './components/GitHubActivity';
import { Hero } from './components/Hero';
import { IntroScreen } from './components/IntroScreen';
import { Navbar } from './components/Navbar';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { Projects } from './components/Projects';
import { ResultModal } from './components/ResultModal';
import { ResumeModal } from './components/ResumeModal';
import { ResumeSection } from './components/ResumeSection';
import { Skills } from './components/Skills';
import { Project } from './data/portfolio';

const INTRO_SEEN_KEY = 'ayush_portfolio_intro_seen';

function shouldShowIntro(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) !== '1';
  } catch {
    return true;
  }
}

export default function App() {
  const [introOpen, setIntroOpen] = useState<boolean>(shouldShowIntro);
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [resultOpen, setResultOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleDismissIntro = () => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browser environments.
    }
    setIntroOpen(false);
  };

  return (
    <div className="site">
      <div className="ambient-backdrop" aria-hidden="true" />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <AnimatePresence>
        {introOpen && <IntroScreen onDismiss={handleDismissIntro} />}
      </AnimatePresence>

      <Navbar
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
      />

      <main id="main-content">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Projects onSelectCaseStudy={setSelectedProject} />
        <Skills />
        <Education onOpenResult={() => setResultOpen(true)} />
        <Experience />
        <Achievements />
        <GitHubActivity />
        <ResumeSection onOpenResume={() => setResumeOpen(true)} />
        <Contact />
      </main>

      <Footer />

      <AnimatePresence>
        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </AnimatePresence>

      <AnimatePresence>
        <ResultModal isOpen={resultOpen} onClose={() => setResultOpen(false)} />
      </AnimatePresence>

      <AnimatePresence>
        <ProjectCaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </AnimatePresence>
    </div>
  );
}
