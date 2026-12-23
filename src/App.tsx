import { lazy, Suspense, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Social } from './components/Social';
import {
  CONTACT_DATA,
  type CertificationItem,
  type ProjectItem,
  type ShowcaseMediaItem,
} from './data/portfolioData';

const NeuralBackground = lazy(() =>
  import('./components/NeuralBackground').then((m) => ({
    default: m.NeuralBackground,
  }))
);

const ProjectModal = lazy(() =>
  import('./components/Modals').then((m) => ({ default: m.ProjectModal }))
);
const DemoModal = lazy(() =>
  import('./components/Modals').then((m) => ({ default: m.DemoModal }))
);
const ReelMediaModal = lazy(() =>
  import('./components/Modals').then((m) => ({ default: m.ReelMediaModal }))
);
const CertificateModal = lazy(() =>
  import('./components/Modals').then((m) => ({ default: m.CertificateModal }))
);
const ResumeModal = lazy(() =>
  import('./components/Modals').then((m) => ({ default: m.ResumeModal }))
);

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
        <Suspense fallback={null}>
          <NeuralBackground />
        </Suspense>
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

        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onWatchDemo={(url) => setDemoVideoUrl(url)}
          />
          <DemoModal
            videoUrl={demoVideoUrl}
            onClose={() => setDemoVideoUrl(null)}
          />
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
        </Suspense>
      </div>
    </MotionConfig>
  );
}

export default App;
