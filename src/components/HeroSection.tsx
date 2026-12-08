import React from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { HeroNeuralCanvas } from './HeroNeuralCanvas';

export const HeroSection: React.FC = () => {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 overflow-hidden bg-transparent bg-editorial-grid"
    >
      {/* 3D Interactive Neural Network Visualization */}
      <HeroNeuralCanvas />

      {/* Subtle top-to-bottom vignette for text contrast */}
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#080B10] via-[#080B10]/80 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12 my-auto py-8">
        <div className="max-w-3xl">
          {/* Small technical label */}
          <div className="animate-fade-up inline-flex items-center gap-3 mb-6 px-3.5 py-1.5 rounded-full border border-[#242C32] bg-[#111820]/75 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A8E6A0] animate-soft-pulse" />
            <span className="font-mono-tech text-[11px] text-[#929BA6]">
              {PERSONAL_INFO.heroLabel}
            </span>
          </div>

          {/* Main Headline with kinetic clip reveal */}
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-extrabold tracking-[-0.03em] leading-[0.94] text-[#F4F5F2]">
            <span className="block overflow-hidden">
              <span className="block animate-clip-reveal delay-100">
                BEYOND THE
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="block animate-clip-reveal delay-200">
                DATA<span className="text-[#A8E6A0]">.</span>
              </span>
            </span>
          </h1>

          {/* Secondary Headline */}
          <p className="animate-fade-up delay-300 font-display text-xl sm:text-2xl lg:text-3xl font-semibold tracking-[0.06em] text-[#A8E6A0] mt-4">
            {PERSONAL_INFO.signatureStatement}
          </p>

          {/* Supporting Statement */}
          <p className="animate-fade-up delay-400 mt-7 text-lg sm:text-xl text-[#F4F5F2]/90 font-light leading-relaxed max-w-2xl">
            &quot;{PERSONAL_INFO.heroSupporting}&quot;
          </p>

          {/* Identity & Additional Introduction */}
          <div className="animate-fade-up delay-500 mt-8 pt-6 border-t border-[#242C32]/90 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10">
            <div>
              <p className="font-display text-base font-bold tracking-wide text-[#F4F5F2]">
                {PERSONAL_INFO.name}
              </p>
              <p className="font-mono-tech text-xs text-[#A8E6A0] mt-0.5">
                {PERSONAL_INFO.role}
              </p>
            </div>
            <p className="text-sm text-[#929BA6] max-w-md leading-relaxed">
              {PERSONAL_INFO.heroAdditional}
            </p>
          </div>

          {/* Two Elegant CTA Buttons */}
          <div className="animate-fade-up delay-600 mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToProjects}
              className="group relative overflow-hidden inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#A8E6A0] text-[#080B10] font-mono-tech text-xs font-semibold tracking-wider hover:bg-[#F4F5F2] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 shadow-[0_0_24px_-6px_rgba(168,230,160,0.55)] cursor-pointer"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>

            <a
              href={PERSONAL_INFO.cvUrl}
              download={PERSONAL_INFO.cvFilename}
              className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#242C32] bg-[#111820]/80 text-[#F4F5F2] font-mono-tech text-xs tracking-wider hover:border-[#A8E6A0] hover:text-[#A8E6A0] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <Download
                size={15}
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
              <span>DOWNLOAD MY CV</span>
            </a>
          </div>
        </div>
      </div>

      {/* Smooth Scroll Indicator */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="group inline-flex items-center gap-2.5 font-mono-tech text-[11px] text-[#929BA6] hover:text-[#A8E6A0] transition-colors"
        >
          <span className="w-7 h-7 rounded-full border border-[#242C32] group-hover:border-[#A8E6A0]/60 flex items-center justify-center transition-colors">
            <ArrowDown size={13} className="animate-bounce" />
          </span>
          <span>SCROLL TO EXPLORE</span>
        </a>

        <span className="hidden sm:block font-mono-tech text-[11px] text-[#929BA6]/70">
          MOVE CURSOR OR CLICK TO PULSE NEURAL FIELD
        </span>
      </div>
    </section>
  );
};
