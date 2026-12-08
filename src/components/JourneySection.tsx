import React from 'react';
import { JOURNEY_ITEMS } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SpotlightCard } from './SpotlightCard';

export const JourneySection: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="journey"
      className="relative py-24 sm:py-32 bg-[#111820]/32 border-t border-[#242C32]"
    >
      <div
        ref={ref}
        className={`max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-5">
              <p className="font-mono-tech text-xs text-[#A8E6A0]">
                05 / MY JOURNEY
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F5F2] leading-[1.04]">
                ALWAYS LEARNING.
                <br />
                ALWAYS BUILDING.
              </h2>
              <p className="text-sm sm:text-base text-[#929BA6] leading-relaxed max-w-md">
                Academic foundations, technical milestones, certifications, and
                hands-on engineering. All entries below are editable in{' '}
                <code className="text-[#A8E6A0]">src/data/portfolio.ts</code>.
              </p>
            </div>
          </div>

          {/* Right Vertical Timeline */}
          <div className="lg:col-span-7">
            <div className="relative pl-7 sm:pl-10 border-l border-[#242C32] space-y-8">
              {JOURNEY_ITEMS.map((item, idx) => (
                <div key={`${item.title}-${idx}`} className="relative">
                  {/* Timeline Node */}
                  <span
                    className="absolute -left-[34px] sm:-left-[46px] top-7 w-3 h-3 rounded-full border-2 border-[#A8E6A0] bg-[#080B10] shadow-[0_0_10px_rgba(168,230,160,0.4)]"
                    aria-hidden="true"
                  />

                  <SpotlightCard
                    style={{ '--stagger-index': idx } as React.CSSProperties}
                    className="stagger-item p-6 sm:p-7 rounded-xl border border-[#242C32] bg-[#141B22] hover:border-[#A8E6A0]/45"
                  >
                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-mono-tech text-[11px] text-[#A8E6A0]">
                          {item.period}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full border border-[#242C32] bg-[#080B10] font-mono-tech text-[10px] text-[#929BA6]">
                          {item.type}
                        </span>
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F5F2]">
                        {item.title}
                      </h3>
                      <p className="font-mono-tech text-xs text-[#929BA6] mt-1 mb-3">
                        {item.organization}
                      </p>
                      <p className="text-sm text-[#F4F5F2]/85 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
