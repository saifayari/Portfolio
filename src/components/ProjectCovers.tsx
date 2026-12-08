import React from 'react';
import { Database, GitBranch, ShoppingBag, Sparkles, Terminal } from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolio';

export const ProjectCover: React.FC<{ id: ProjectCaseStudy['id'] }> = ({ id }) => {
  if (id === 'text-to-sql') {
    return (
      <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] bg-[#080B10] rounded-xl border border-[#242C32] overflow-hidden p-5 sm:p-7 flex flex-col justify-between">
        {/* Subtle grid + animated scanline */}
        <div className="absolute inset-0 bg-editorial-grid opacity-50 pointer-events-none" />
        <div
          className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#A8E6A0]/8 to-transparent animate-scan-sweep pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#A8E6A0]/8 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-[#242C32] pb-3">
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-[#A8E6A0]" />
            <span className="font-mono-tech text-[10px] text-[#929BA6]">
              NL_TO_SQL // SEMANTIC PARSER
            </span>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#A8E6A0]/10 border border-[#A8E6A0]/30 font-mono-tech text-[10px] text-[#A8E6A0]">
            LLM ENGINE
          </span>
        </div>

        {/* Visual Flow */}
        <div className="relative z-10 my-auto py-4 space-y-3">
          <div className="p-3 rounded-lg bg-[#111820] border border-[#242C32]">
            <p className="font-mono-tech text-[9px] text-[#929BA6] mb-1">NATURAL LANGUAGE INPUT</p>
            <p className="text-xs sm:text-sm text-[#F4F5F2] font-medium">
              "Show me the five most popular products."
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-[#A8E6A0]">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#A8E6A0]/40 to-transparent" />
            <Sparkles size={13} />
            <span className="font-mono-tech text-[9px]">SCHEMA-AWARE SYNTHESIS</span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#A8E6A0]/40 to-transparent" />
          </div>

          <div className="p-3 rounded-lg bg-[#141B22] border border-[#A8E6A0]/30 font-mono text-[11px] leading-relaxed text-[#F4F5F2]">
            <span className="text-[#A8E6A0]">SELECT</span> p.product_name,{' '}
            <span className="text-[#A8E6A0]">COUNT</span>(o.order_id){' '}
            <span className="text-[#A8E6A0]">AS</span> total_orders
            <br />
            <span className="text-[#A8E6A0]">FROM</span> products p{' '}
            <span className="text-[#A8E6A0]">JOIN</span> order_items o{' '}
            <span className="text-[#A8E6A0]">ON</span> p.id = o.product_id
            <br />
            <span className="text-[#A8E6A0]">GROUP BY</span> p.product_name{' '}
            <span className="text-[#A8E6A0]">ORDER BY</span> total_orders{' '}
            <span className="text-[#A8E6A0]">DESC LIMIT</span> 5;
          </div>
        </div>

        {/* Bottom Schema Status */}
        <div className="relative z-10 flex items-center justify-between pt-3 border-t border-[#242C32] font-mono-tech text-[10px] text-[#929BA6]">
          <span className="flex items-center gap-1.5">
            <Database size={12} className="text-[#A8E6A0]" />
            RELATIONAL SCHEMA BOUND
          </span>
          <span>READ-ONLY SAFE</span>
        </div>
      </div>
    );
  }

  if (id === 'spotify-pipeline') {
    return (
      <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] bg-[#080B10] rounded-xl border border-[#242C32] overflow-hidden p-5 sm:p-7 flex flex-col justify-between">
        <div className="absolute inset-0 bg-editorial-grid opacity-50 pointer-events-none" />
        <div
          className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-[#A8E6A0]/8 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between border-b border-[#242C32] pb-3">
          <div className="flex items-center gap-2">
            <GitBranch size={14} className="text-[#A8E6A0]" />
            <span className="font-mono-tech text-[10px] text-[#929BA6]">
              ETL_ORCHESTRATION // AIRFLOW + DBT
            </span>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#A8E6A0]/10 border border-[#A8E6A0]/30 font-mono-tech text-[10px] text-[#A8E6A0]">
            DAG ACTIVE
          </span>
        </div>

        {/* Animated SVG Pipeline Nodes */}
        <div className="relative z-10 my-auto py-4">
          <svg
            viewBox="0 0 420 155"
            className="w-full h-auto"
            role="img"
            aria-label="Spotify Data Pipeline Diagram"
          >
            {/* Connecting Data-Flow Lines */}
            <path
              d="M 80 42 L 155 42"
              stroke="#A8E6A0"
              strokeWidth="1.5"
              className="animate-data-flow"
            />
            <path
              d="M 245 42 L 320 42"
              stroke="#A8E6A0"
              strokeWidth="1.5"
              className="animate-data-flow"
            />
            <path
              d="M 360 64 L 360 92 L 210 92 L 210 105"
              fill="none"
              stroke="#242C32"
              strokeWidth="1.5"
            />
            <path
              d="M 360 64 L 360 92 L 210 92 L 210 105"
              fill="none"
              stroke="#A8E6A0"
              strokeWidth="1.5"
              className="animate-data-flow"
            />
            <path
              d="M 255 125 L 320 125"
              stroke="#A8E6A0"
              strokeWidth="1.5"
              className="animate-data-flow"
            />
            <path
              d="M 165 125 L 95 125"
              stroke="#929BA6"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />

            {/* Nodes */}
            {[
              { x: 12, y: 20, w: 72, h: 44, title: 'SPOTIFY API', sub: 'REST' },
              { x: 155, y: 20, w: 90, h: 44, title: 'EXTRACTION', sub: 'Python' },
              { x: 320, y: 20, w: 88, h: 44, title: 'AIRFLOW', sub: 'Orchestrator' },
              { x: 165, y: 103, w: 90, h: 44, title: 'DBT MODELS', sub: 'Transform' },
              { x: 320, y: 103, w: 88, h: 44, title: 'ANALYTICS', sub: 'Output' },
              { x: 12, y: 103, w: 83, h: 44, title: 'STORAGE', sub: 'Raw Layer' },
            ].map((node) => (
              <g key={node.title}>
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="6"
                  fill="#141B22"
                  stroke="#242C32"
                  strokeWidth="1.2"
                />
                <text
                  x={node.x + node.w / 2}
                  y={node.y + 19}
                  textAnchor="middle"
                  fill="#F4F5F2"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  {node.title}
                </text>
                <text
                  x={node.x + node.w / 2}
                  y={node.y + 33}
                  textAnchor="middle"
                  fill="#A8E6A0"
                  fontSize="7.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.sub}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="relative z-10 flex items-center justify-between pt-3 border-t border-[#242C32] font-mono-tech text-[10px] text-[#929BA6]">
          <span>LINEAGE & QUALITY TESTS</span>
          <span className="text-[#A8E6A0]">AUTOMATED PIPELINE</span>
        </div>
      </div>
    );
  }

  // Project 03: Amazon Recommendation System
  return (
    <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] bg-[#080B10] rounded-xl border border-[#242C32] overflow-hidden p-5 sm:p-7 flex flex-col justify-between">
      <div className="absolute inset-0 bg-editorial-grid opacity-50 pointer-events-none" />
      <div
        className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#A8E6A0]/8 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between border-b border-[#242C32] pb-3">
        <div className="flex items-center gap-2">
          <ShoppingBag size={14} className="text-[#A8E6A0]" />
          <span className="font-mono-tech text-[10px] text-[#929BA6]">
            RECOMMENDER // COLLABORATIVE FILTERING
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-[#A8E6A0]/10 border border-[#A8E6A0]/30 font-mono-tech text-[10px] text-[#A8E6A0]">
          WEB UI
        </span>
      </div>

      {/* Product Intelligence Matrix */}
      <div className="relative z-10 my-auto py-4 space-y-3">
        <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#111820] border border-[#242C32]">
          <span className="font-mono-tech text-[10px] text-[#929BA6]">
            QUERY CONTEXT: &quot;WIRELESS AUDIO&quot;
          </span>
          <span className="font-mono-tech text-[10px] text-[#A8E6A0]">TOP-N RANKED</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {[
            { rank: '#01', name: 'Studio ANC Headphones', tag: 'Audio' },
            { rank: '#02', name: 'USB-C DAC Adapter', tag: 'Accessory' },
            { rank: '#03', name: 'Hard Shell Travel Case', tag: 'Protection' },
          ].map((item) => (
            <div
              key={item.rank}
              className="p-3 rounded-lg bg-[#141B22] border border-[#242C32] flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[9px] text-[#A8E6A0]">{item.rank}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#A8E6A0]" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#F4F5F2] leading-snug">
                  {item.name}
                </p>
                <p className="font-mono-tech text-[9px] text-[#929BA6] mt-1">{item.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-[#242C32] font-mono-tech text-[10px] text-[#929BA6]">
        <span>USER-ITEM INTERACTIONS</span>
        <span>PERSONALIZED DISCOVERY</span>
      </div>
    </div>
  );
};
