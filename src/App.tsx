import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import {
  CertificateModal,
  DemoModal,
  ProjectModal,
  ReelMediaModal,
  ResumeModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { NeuralBackground } from './components/NeuralBackground';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Social } from './components/Social';
import {
  CONTACT_DATA,
  type CertificationItem,
  type ProjectItem,
  type ShowcaseMediaItem,
} from './data/portfolioData';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [demoVideoUrl, setDemoVideoUrl] = useState<string | null>(null);
  const [selectedReelItem, setSelectedReelItem] =
    useState<ShowcaseMediaItem | null>(null);
  const [selectedCredential, setSelectedCredential] =
    useState<CertificationItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08090A] text-[#F4F1EB]">
      <CustomCursor />
      <NeuralBackground />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Projects
          onSelectProject={setSelectedProject}
          onSelectReelMedia={setSelectedReelItem}
        />
        <Skills />
        <Certifications onSelectItem={setSelectedCredential} />
        <Social />
        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onWatchDemo={(url) => setDemoVideoUrl(url)}
      />
      <DemoModal videoUrl={demoVideoUrl} onClose={() => setDemoVideoUrl(null)} />
      <ReelMediaModal
        item={selectedReelItem}
        onClose={() => setSelectedReelItem(null)}
      />
      <CertificateModal
        item={selectedCredential}
        onClose={() => setSelectedCredential(null)}
      />
      <ResumeModal
        open={resumeOpen}
        resumePath={CONTACT_DATA.resumePath}
        onClose={() => setResumeOpen(false)}
      />
      </div>
    </MotionConfig>
  );
}

export default App;
