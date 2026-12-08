import React from 'react';
import { WORKFLOW_STEPS } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SpotlightCard } from './SpotlightCard';

export const WorkflowSection: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="workflow"
      className="relative py-24 sm:py-32 bg-[#080B10]/20 border-t border-[#242C32] overflow-hidden"
    >
      <div
        ref={ref}
        className={`max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <div className="mb-16">
          <p className="font-mono-tech text-xs text-[#A8E6A0] mb-3">
            04 / METHODOLOGY
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4F5F2] leading-[1.04]">
            FROM RAW DATA
            <br />
            TO REAL INTELLIGENCE.
          </h2>
        </div>

        {/* Connected Visual Timeline */}
        <div className="relative">
          {/* Base connector + traveling green signal beam */}
          <div
            className="hidden lg:block absolute top-11 left-0 right-0 h-px bg-[#242C32] overflow-hidden"
            aria-hidden="true"
          >
            <div className="w-1/4 h-full bg-gradient-to-r from-transparent via-[#A8E6A0] to-transparent animate-beam" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
            {WORKFLOW_STEPS.map((step, idx) => (
              <SpotlightCard
                key={step.number}
                style={{ '--stagger-index': idx } as React.CSSProperties}
                className="stagger-item group relative p-5 rounded-xl border border-[#242C32] bg-[#141B22]/85 hover:border-[#A8E6A0]/60 flex flex-col justify-between"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-8 h-8 rounded-full border border-[#A8E6A0]/40 bg-[#080B10] flex items-center justify-center font-mono-tech text-[11px] text-[#A8E6A0] group-hover:bg-[#A8E6A0] group-hover:text-[#080B10] group-hover:scale-110 transition-all duration-300">
                      {step.number}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#A8E6A0]/40 group-hover:bg-[#A8E6A0] group-hover:shadow-[0_0_8px_#A8E6A0] transition-all duration-300" />
                  </div>

                  <h3 className="font-mono-tech text-xs font-semibold text-[#F4F5F2] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#929BA6] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="relative z-10 mt-5 pt-3 border-t border-[#242C32]/70">
                  <p className="font-mono-tech text-[9px] text-[#A8E6A0]/80">
                    {step.artifact}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
