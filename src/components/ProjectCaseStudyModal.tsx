import React, { useEffect } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectCaseStudy } from '../data/portfolio';
import { ProjectCover } from './ProjectCovers';
import { ProjectInteractiveSection } from './ProjectDemonstrations';

interface ProjectCaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  project,
  onClose,
  onSelectProject,
}) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  const hasValidGithub =
    Boolean(project.githubUrl) && !project.githubUrl.startsWith('[');
  const hasValidLive =
    Boolean(project.liveUrl) && !project.liveUrl.startsWith('[');

  return (
    <div
      className="fixed inset-0 z-50 bg-[#080B10]/95 backdrop-blur-xl overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Case study: ${project.title}`}
    >
      {/* Sticky Top Bar */}
      <div className="sticky top-0 z-20 bg-[#080B10]/90 backdrop-blur-md border-b border-[#242C32]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs text-[#A8E6A0]">
              PROJECT {project.number}
            </span>
            <span className="text-[#242C32]">/</span>
            <span className="font-display text-sm font-bold text-[#F4F5F2] truncate">
              {project.title}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#242C32] bg-[#111820] text-xs font-mono-tech text-[#F4F5F2] hover:border-[#A8E6A0] hover:text-[#A8E6A0] transition-colors cursor-pointer"
          >
            <span>CLOSE</span>
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Main Case Study Content */}
      <div
        key={project.id}
        className="animate-modal-in max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-16"
      >
        {/* Header: Number, Title, Category, Short Description, Cover */}
        <header className="space-y-8">
          <div className="space-y-4">
            <p className="font-mono-tech text-xs text-[#A8E6A0]">
              {project.number} // {project.category}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F4F5F2] whitespace-pre-line leading-[1.03]">
              {project.headline}
            </h2>
            <p className="text-base sm:text-xl text-[#929BA6] max-w-3xl leading-relaxed font-light">
              {project.shortDescription}
            </p>
          </div>

          <ProjectCover id={project.id} />
        </header>

        {/* Overview, Problem, Solution */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl border border-[#242C32] bg-[#141B22]">
            <p className="font-mono-tech text-[11px] text-[#A8E6A0] mb-3">
              01 / OVERVIEW
            </p>
            <p className="text-sm text-[#F4F5F2]/90 leading-relaxed">
              {project.overview}
            </p>
          </div>

          <div className="p-6 rounded-xl border border-[#242C32] bg-[#141B22]">
            <p className="font-mono-tech text-[11px] text-[#A8E6A0] mb-3">
              02 / THE PROBLEM
            </p>
            <p className="text-sm text-[#F4F5F2]/90 leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="p-6 rounded-xl border border-[#242C32] bg-[#141B22]">
            <p className="font-mono-tech text-[11px] text-[#A8E6A0] mb-3">
              03 / THE SOLUTION
            </p>
            <p className="text-sm text-[#F4F5F2]/90 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Methodology */}
        <section className="p-6 sm:p-8 rounded-xl border border-[#242C32] bg-[#111820]">
          <p className="font-mono-tech text-xs text-[#A8E6A0] mb-5">
            04 / METHODOLOGY
          </p>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.methodology.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-4 p-4 rounded-lg bg-[#141B22] border border-[#242C32]"
              >
                <span className="font-mono-tech text-xs text-[#A8E6A0] pt-0.5">
                  0{idx + 1}
                </span>
                <p className="text-sm text-[#F4F5F2]/90 leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Technical Architecture */}
        <section className="space-y-5">
          <p className="font-mono-tech text-xs text-[#A8E6A0]">
            05 / TECHNICAL ARCHITECTURE
          </p>
          <div className="p-6 sm:p-8 rounded-xl border border-[#242C32] bg-[#141B22]">
            <div className="flex flex-col items-stretch gap-3 max-w-2xl mx-auto">
              {project.architectureSteps.map((node, idx) => (
                <React.Fragment key={node.step}>
                  <div className="px-5 py-3.5 rounded-lg border border-[#242C32] bg-[#080B10] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="font-mono-tech text-xs text-[#F4F5F2] font-semibold">
                      {node.step}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[#A8E6A0]">
                      {node.detail}
                    </span>
                  </div>
                  {idx < project.architectureSteps.length - 1 && (
                    <div className="flex justify-center text-[#A8E6A0]/70">
                      <ArrowDown size={16} />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* Technologies & Implementation */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 rounded-xl border border-[#242C32] bg-[#141B22]">
            <p className="font-mono-tech text-[11px] text-[#A8E6A0] mb-4">
              06 / TECHNOLOGIES
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-full border border-[#242C32] bg-[#080B10] font-mono-tech text-[11px] text-[#F4F5F2]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 p-6 rounded-xl border border-[#242C32] bg-[#141B22]">
            <p className="font-mono-tech text-[11px] text-[#A8E6A0] mb-4">
              07 / IMPLEMENTATION
            </p>
            <p className="text-sm text-[#F4F5F2]/90 leading-relaxed">
              {project.implementation}
            </p>
          </div>
        </section>

        {/* Interactive Demonstration / Visuals */}
        <section className="space-y-4">
          <p className="font-mono-tech text-xs text-[#A8E6A0]">
            08 / INTERACTIVE PREVIEW &amp; SYSTEM VISUALS
          </p>
          <ProjectInteractiveSection projectId={project.id} />
        </section>

        {/* Results & Key Learnings */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl border border-[#242C32] bg-[#141B22] space-y-5">
            <p className="font-mono-tech text-xs text-[#A8E6A0]">
              09 / RESULTS
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.results.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-4 rounded-lg border border-[#242C32] bg-[#080B10]"
                >
                  <p className="font-mono-tech text-[10px] text-[#929BA6]">
                    {m.label}
                  </p>
                  <p className="font-display text-lg font-bold text-[#A8E6A0] mt-1">
                    {m.value}
                  </p>
                  {m.note && (
                    <p className="text-[11px] text-[#929BA6] mt-1">{m.note}</p>
                  )}
                </div>
              ))}
            </div>
            <p className="text-sm text-[#929BA6] leading-relaxed">
              {project.results.summary}
            </p>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl border border-[#242C32] bg-[#141B22] space-y-4">
            <p className="font-mono-tech text-xs text-[#A8E6A0]">
              10 / KEY LEARNINGS
            </p>
            <ul className="space-y-3">
              {project.learnings.map((learning, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-[#F4F5F2]/90 leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A8E6A0] mt-2 shrink-0" />
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* External Links (Shown ONLY when actual URLs are provided) */}
        <section className="pt-6 border-t border-[#242C32] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {hasValidGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#242C32] bg-[#141B22] font-mono-tech text-xs text-[#F4F5F2] hover:border-[#A8E6A0] hover:text-[#A8E6A0] transition-colors"
              >
                <Github size={15} />
                <span>VIEW SOURCE CODE ON GITHUB</span>
              </a>
            )}
            {hasValidLive && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#A8E6A0] font-mono-tech text-xs font-semibold text-[#080B10] hover:bg-[#F4F5F2] transition-colors"
              >
                <ExternalLink size={15} />
                <span>VIEW LIVE PROJECT</span>
              </a>
            )}
            {!hasValidGithub && !hasValidLive && (
              <p className="font-mono-tech text-[11px] text-[#929BA6]">
                Repository &amp; live deployment links can be enabled in{' '}
                <code className="text-[#A8E6A0]">src/data/portfolio.ts</code>.
              </p>
            )}
          </div>

          {/* Smooth transition between project case studies */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#242C32] bg-[#111820] font-mono-tech text-[11px] text-[#929BA6] hover:text-[#F4F5F2] hover:border-[#A8E6A0]/50 transition-colors cursor-pointer"
            >
              <ArrowLeft size={13} />
              <span>PREV: {prevProject.number}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#242C32] bg-[#111820] font-mono-tech text-[11px] text-[#929BA6] hover:text-[#F4F5F2] hover:border-[#A8E6A0]/50 transition-colors cursor-pointer"
            >
              <span>NEXT: {nextProject.number}</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
