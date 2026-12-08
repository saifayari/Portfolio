import React from 'react';
import { User } from 'lucide-react';
import { ABOUT_INFO } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SpotlightCard } from './SpotlightCard';

export const AboutSection: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#111820]/32 border-t border-[#242C32]"
    >
      <div
        ref={ref}
        className={`max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 transition-all duration-700 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        {/* Section Header */}
        <div className="mb-14">
          <p className="font-mono-tech text-xs text-[#A8E6A0] mb-3">
            {ABOUT_INFO.sectionLabel}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4F5F2] max-w-3xl leading-[1.05]">
            {ABOUT_INFO.title}
          </h2>
        </div>

        {/* Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Portrait & Technical Profile */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-[#242C32] bg-[#141B22]">
              {ABOUT_INFO.portraitUrl ? (
                <img
                  src={ABOUT_INFO.portraitUrl}
                  alt={ABOUT_INFO.portraitAlt}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#141B22] to-[#080B10]">
                  <div className="w-20 h-20 rounded-full border border-[#242C32] bg-[#111820] flex items-center justify-center mb-5 text-[#A8E6A0]">
                    <User size={34} strokeWidth={1.5} />
                  </div>
                  <p className="font-mono-tech text-xs text-[#F4F5F2] mb-2">
                    PORTRAIT PLACEHOLDER
                  </p>
                  <p className="text-xs text-[#929BA6] max-w-xs leading-relaxed">
                    Add your portrait image path in{' '}
                    <code className="text-[#A8E6A0]">src/data/portfolio.ts</code>{' '}
                    to display your professional photograph.
                  </p>
                </div>
              )}
              <div className="absolute bottom-4 left-4 right-4 px-4 py-2.5 rounded-lg bg-[#080B10]/85 backdrop-blur-md border border-[#242C32] flex items-center justify-between">
                <span className="font-mono-tech text-[10px] text-[#929BA6]">
                  PROFILE // EDITION 2026
                </span>
                <span className="w-2 h-2 rounded-full bg-[#A8E6A0]" />
              </div>
            </div>

            {/* Technical Profile Card */}
            <div className="rounded-xl border border-[#242C32] bg-[#141B22] p-6">
              <p className="font-mono-tech text-[11px] text-[#A8E6A0] mb-4">
                TECHNICAL PROFILE
              </p>
              <dl className="space-y-3.5">
                {ABOUT_INFO.technicalProfile.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pb-3 border-b border-[#242C32]/70 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-mono-tech text-[11px] text-[#929BA6]">
                      {item.label}
                    </dt>
                    <dd className="font-mono-tech text-xs text-[#F4F5F2] font-medium">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Narrative, Quote, & Dimensions */}
          <div className="lg:col-span-7 space-y-10">
            {/* Personal Introduction */}
            <div className="space-y-5 text-base sm:text-lg text-[#F4F5F2]/90 leading-relaxed font-light">
              {ABOUT_INFO.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Highlighted Philosophy Statement */}
            <blockquote className="relative pl-6 sm:pl-8 py-4 border-l-2 border-[#A8E6A0] bg-[#141B22]/60 rounded-r-xl pr-6">
              <p className="font-display text-xl sm:text-2xl font-semibold text-[#F4F5F2] leading-snug">
                "{ABOUT_INFO.highlightQuote}"
              </p>
            </blockquote>

            {/* Editable Academic & Curiosity Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <SpotlightCard className="p-6 rounded-xl border border-[#242C32] bg-[#141B22] hover:border-[#A8E6A0]/45">
                <p className="relative z-10 font-mono-tech text-[11px] text-[#A8E6A0] mb-2">
                  ACADEMIC BACKGROUND
                </p>
                <p className="relative z-10 text-sm text-[#929BA6] leading-relaxed">
                  {ABOUT_INFO.academicBackground}
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-6 rounded-xl border border-[#242C32] bg-[#141B22] hover:border-[#A8E6A0]/45">
                <p className="relative z-10 font-mono-tech text-[11px] text-[#A8E6A0] mb-2">
                  AREAS OF INTEREST
                </p>
                <p className="relative z-10 text-sm text-[#929BA6] leading-relaxed">
                  {ABOUT_INFO.areasOfInterest}
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-6 rounded-xl border border-[#242C32] bg-[#141B22] hover:border-[#A8E6A0]/45">
                <p className="relative z-10 font-mono-tech text-[11px] text-[#A8E6A0] mb-2">
                  TECHNICAL CURIOSITY
                </p>
                <p className="relative z-10 text-sm text-[#929BA6] leading-relaxed">
                  {ABOUT_INFO.technicalCuriosity}
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-6 rounded-xl border border-[#242C32] bg-[#141B22] hover:border-[#A8E6A0]/45">
                <p className="relative z-10 font-mono-tech text-[11px] text-[#A8E6A0] mb-2">
                  PERSONAL PHILOSOPHY
                </p>
                <p className="relative z-10 text-sm text-[#929BA6] leading-relaxed">
                  {ABOUT_INFO.personalPhilosophy}
                </p>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
