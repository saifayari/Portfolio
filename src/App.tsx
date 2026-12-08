import React, { useState } from 'react';
import { ProjectCaseStudy } from './data/portfolio';
import { AmbientMotion } from './components/AmbientMotion';
import { GlobalBackgroundCanvas } from './components/GlobalBackgroundCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { TechStackSection } from './components/TechStackSection';
import { WorkflowSection } from './components/WorkflowSection';
import { JourneySection } from './components/JourneySection';
import { InterestsSection } from './components/InterestsSection';
import { ContactSection } from './components/ContactSection';

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

  return (
    <div className="relative min-h-screen bg-[#080B10] text-[#F4F5F2]">
      <GlobalBackgroundCanvas />
      <AmbientMotion />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <TechStackSection />
        <WorkflowSection />
        <JourneySection />
        <InterestsSection />
        <ContactSection />
      </main>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
};

export default App;
