import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { DeskShowcase } from './components/DeskShowcase';
import { Hero } from './components/Hero';
import { LiveSearchModal } from './components/LiveSearchModal';
import { MarkFooter } from './components/MarkFooter';
import { Navbar } from './components/Navbar';
import { ProjectsToolkit } from './components/ProjectsToolkit';
import { StackGrid } from './components/StackGrid';
import type { Project } from './types/portfolio';

export function App() {
  const [motionPaused, setMotionPaused] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    document.documentElement.dataset.motion = motionPaused ? 'paused' : 'running';
  }, [motionPaused]);

  const openInspector = (project: Project | null = null) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <div className="min-h-screen overflow-x-clip bg-[#0A0A0C] text-[#FBFBF8]">
        <Navbar />
        <main>
          <Hero
            onOpenLiveDemo={() => openInspector(null)}
            motionPaused={motionPaused}
            onToggleMotion={() => setMotionPaused((prev) => !prev)}
          />
          <DeskShowcase onSelectProject={(p) => openInspector(p)} />
          <ProjectsToolkit onInspect={(p) => openInspector(p)} />
          
          <StackGrid />
        </main>
        <MarkFooter />

        <LiveSearchModal
          key={selectedProject?.id ?? 'all'}
          isOpen={modalOpen}
          initialProject={selectedProject}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
