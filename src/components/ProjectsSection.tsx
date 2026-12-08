import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectCaseStudy } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { ProjectCover } from './ProjectCovers';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
}) => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 bg-[#080B10]/20 border-t border-[#242C32]"
    >
      <div
        ref={ref}
        className={`max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <p className="font-mono-tech text-xs text-[#A8E6A0] mb-3">
              02 / SELECTED WORK
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4F5F2] leading-[1.04]">
              THREE PROJECTS.
              <br />
              THREE DIMENSIONS OF INTELLIGENCE.
            </h2>
          </div>

          <p className="text-base text-[#929BA6] max-w-md leading-relaxed">
            &quot;From natural language understanding to data engineering and
            intelligent recommendations, these projects represent my approach to
            solving problems through technology.&quot;
          </p>
        </div>

        {/* Three Flagship Projects */}
        <div className="space-y-12">
          {PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <SpotlightCard
                key={project.id}
                style={{ '--stagger-index': idx } as React.CSSProperties}
                className="stagger-item group rounded-2xl border border-[#242C32] bg-[#141B22]/75 hover:border-[#A8E6A0]/55 p-6 sm:p-8 lg:p-10"
              >
                <article className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Cover Visual */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div
                      onClick={() => onSelectProject(project)}
                      className="cursor-pointer transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                    >
                      <ProjectCover id={project.id} />
                    </div>
                  </div>

                  {/* Editorial Narrative */}
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-[#242C32] pb-4">
                      <span className="font-mono-tech text-xs text-[#A8E6A0]">
                        PROJECT {project.number}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#929BA6] text-right">
                        {project.category}
                      </span>
                    </div>

                    <div>
                      <p className="font-mono-tech text-xs text-[#929BA6] mb-2">
                        {project.title}
                      </p>
                      <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#F4F5F2] whitespace-pre-line leading-[1.1]">
                        {project.headline}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-[#929BA6] leading-relaxed">
                      {project.shortDescription}
                    </p>

                    {/* Editable Technology Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full border border-[#242C32] bg-[#080B10] font-mono-tech text-[10px] text-[#F4F5F2] group-hover:border-[#A8E6A0]/30 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#080B10] border border-[#242C32] text-[#F4F5F2] font-mono-tech text-xs group-hover:bg-[#A8E6A0] group-hover:text-[#080B10] group-hover:border-[#A8E6A0] transition-all duration-300 cursor-pointer"
                      >
                        <span>EXPLORE CASE STUDY</span>
                        <ArrowUpRight
                          size={15}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
