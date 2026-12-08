import React from 'react';
import { INTERESTS } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SpotlightCard } from './SpotlightCard';

export const InterestsSection: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section className="relative py-20 sm:py-24 bg-[#080B10]/20 border-t border-[#242C32]">
      <div
        ref={ref}
        className={`max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono-tech text-xs text-[#A8E6A0] mb-3">
              06 / PERSPECTIVE
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F4F5F2]">
              PERSONAL INTERESTS &amp; CREATIVE THINKING.
            </h2>
          </div>
          <p className="text-sm text-[#929BA6] max-w-md">
            The curiosity and creative habits behind the technical work.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INTERESTS.map((interest, idx) => (
            <SpotlightCard
              key={interest.title}
              style={{ '--stagger-index': idx } as React.CSSProperties}
              className="stagger-item p-6 rounded-xl border border-[#242C32] bg-[#141B22]/65 hover:border-[#A8E6A0]/45"
            >
              <div className="relative z-10">
                <span className="font-mono-tech text-[10px] text-[#A8E6A0]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#F4F5F2] mt-2 mb-2">
                  {interest.title}
                </h3>
                <p className="text-sm text-[#929BA6] leading-relaxed">
                  {interest.detail}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
