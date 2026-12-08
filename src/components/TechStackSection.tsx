import React from 'react';
import {
  BarChart3,
  Brain,
  Code2,
  Cpu,
  Database,
  Layers,
  Terminal,
  Workflow,
} from 'lucide-react';
import { TECH_STACK } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SpotlightCard } from './SpotlightCard';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  PROGRAMMING: <Code2 size={16} />,
  'DATA ANALYSIS': <BarChart3 size={16} />,
  'MACHINE LEARNING': <Cpu size={16} />,
  'DEEP LEARNING': <Layers size={16} />,
  'DATA ENGINEERING': <Workflow size={16} />,
  'ARTIFICIAL INTELLIGENCE': <Brain size={16} />,
  VISUALIZATION: <Database size={16} />,
  'DEVELOPMENT TOOLS': <Terminal size={16} />,
};

export const TechStackSection: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 bg-[#111820]/32 border-t border-[#242C32]"
    >
      <div
        ref={ref}
        className={`max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <div className="mb-16">
          <p className="font-mono-tech text-xs text-[#A8E6A0] mb-3">
            03 / TECHNOLOGIES
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4F5F2] leading-[1.04]">
            TOOLS FOR THINKING.
            <br />
            TECHNOLOGIES FOR BUILDING.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TECH_STACK.map((group, idx) => (
            <SpotlightCard
              key={group.category}
              style={{ '--stagger-index': idx } as React.CSSProperties}
              className="stagger-item group p-6 rounded-xl border border-[#242C32] bg-[#141B22] hover:border-[#A8E6A0]/50 flex flex-col justify-between"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#242C32]">
                  <span className="font-mono-tech text-[11px] text-[#A8E6A0]">
                    {group.code} // {group.category}
                  </span>
                  <span className="text-[#929BA6] group-hover:text-[#A8E6A0] group-hover:scale-110 transition-all duration-300">
                    {CATEGORY_ICONS[group.category] ?? <Cpu size={16} />}
                  </span>
                </div>

                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-baseline justify-between gap-2"
                    >
                      <span className="text-sm font-medium text-[#F4F5F2] group-hover:text-white transition-colors">
                        {item.name}
                      </span>
                      {item.note && (
                        <span className="font-mono-tech text-[10px] text-[#929BA6] text-right">
                          {item.note}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
