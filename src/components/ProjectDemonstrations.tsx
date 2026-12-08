import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Database,
  Search,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolio';

// ============================================================================
// 01. TEXT TO SQL — ILLUSTRATIVE INTERACTIVE DEMONSTRATION
// ============================================================================

const SQL_EXAMPLES = [
  {
    prompt: 'Show me the five most popular products.',
    sql: `SELECT
  p.product_id,
  p.product_name,
  p.category,
  COUNT(oi.order_id) AS order_count
FROM products p
JOIN order_items oi ON p.product_id = oi.product_id
GROUP BY p.product_id, p.product_name, p.category
ORDER BY order_count DESC
LIMIT 5;`,
    columns: ['product_id', 'product_name', 'category', 'order_count'],
    rows: [
      ['P-104', 'Noise-Canceling Headphones', 'Electronics', '1,284'],
      ['P-219', 'Ergonomic Desk Stand', 'Workspace', '1,102'],
      ['P-087', 'Mechanical Keyboard Pro', 'Peripherals', '968'],
      ['P-312', 'USB-C Multiport Hub', 'Accessories', '845'],
      ['P-156', '4K Webcam Studio', 'Electronics', '791'],
    ],
  },
  {
    prompt: 'What is the monthly revenue trend for the last quarter?',
    sql: `SELECT
  DATE_TRUNC('month', order_date) AS billing_month,
  COUNT(DISTINCT order_id) AS total_orders,
  ROUND(SUM(total_amount), 2) AS monthly_revenue
FROM orders
WHERE order_date >= CURRENT_DATE - INTERVAL '3 months'
GROUP BY 1
ORDER BY 1 ASC;`,
    columns: ['billing_month', 'total_orders', 'monthly_revenue'],
    rows: [
      ['2026-09-01', '3,410', '$184,920.00'],
      ['2026-10-01', '3,892', '$211,450.50'],
      ['2026-11-01', '4,215', '$238,110.00'],
    ],
  },
];

export const TextToSqlDemo: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = SQL_EXAMPLES[selectedIdx];

  return (
    <div className="rounded-xl border border-[#242C32] bg-[#080B10] overflow-hidden">
      {/* Clear Illustrative Label */}
      <div className="px-5 py-3 bg-[#111820] border-b border-[#242C32] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-[#A8E6A0]" />
          <span className="font-mono-tech text-[11px] text-[#F4F5F2]">
            INTERACTIVE VISUAL DEMONSTRATION
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#A8E6A0]/10 border border-[#A8E6A0]/30 font-mono-tech text-[10px] text-[#A8E6A0]">
          <AlertCircle size={11} />
          ILLUSTRATIVE PREVIEW (MOCK DATA)
        </span>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        {/* Prompt Selector */}
        <div>
          <p className="font-mono-tech text-[10px] text-[#929BA6] mb-2">
            SELECT NATURAL LANGUAGE QUERY
          </p>
          <div className="flex flex-wrap gap-2">
            {SQL_EXAMPLES.map((ex, idx) => (
              <button
                key={ex.prompt}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`text-left px-3.5 py-2 rounded-lg border text-xs transition-all cursor-pointer ${
                  selectedIdx === idx
                    ? 'border-[#A8E6A0] bg-[#A8E6A0]/10 text-[#F4F5F2]'
                    : 'border-[#242C32] bg-[#141B22] text-[#929BA6] hover:text-[#F4F5F2]'
                }`}
              >
                &quot;{ex.prompt}&quot;
              </button>
            ))}
          </div>
        </div>

        {/* Generated SQL */}
        <div className="rounded-lg border border-[#242C32] bg-[#111820] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono-tech text-[10px] text-[#A8E6A0]">
              GENERATED SQL QUERY
            </span>
            <span className="font-mono-tech text-[10px] text-[#929BA6]">
              POSTGRESQL DIALECT
            </span>
          </div>
          <pre className="font-mono text-xs text-[#F4F5F2] overflow-x-auto leading-relaxed">
            <code>{current.sql}</code>
          </pre>
        </div>

        {/* Mock Results Table */}
        <div className="rounded-lg border border-[#242C32] bg-[#141B22] overflow-hidden">
          <div className="px-4 py-2.5 border-b border-[#242C32] flex items-center justify-between">
            <span className="font-mono-tech text-[10px] text-[#929BA6] flex items-center gap-1.5">
              <Database size={12} className="text-[#A8E6A0]" />
              ILLUSTRATIVE QUERY OUTPUT
            </span>
            <span className="font-mono-tech text-[10px] text-[#929BA6]">
              {current.rows.length} ROWS
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#242C32] bg-[#111820]">
                  {current.columns.map((col) => (
                    <th
                      key={col}
                      className="px-4 py-2.5 font-mono-tech text-[10px] text-[#A8E6A0] font-medium"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {current.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-b border-[#242C32]/60 last:border-b-0 hover:bg-[#111820]/60"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-4 py-2.5 text-xs text-[#F4F5F2]/90 font-mono"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 02. SPOTIFY DATA PIPELINE — AIRFLOW DAG & DBT LINEAGE VISUALS
// ============================================================================

export const SpotifyPipelineVisuals: React.FC = () => {
  const dagTasks = [
    { id: 'extract_spotify_api', status: 'SUCCESS', detail: 'Fetch tracks & audio features' },
    { id: 'load_raw_storage', status: 'SUCCESS', detail: 'Persist raw JSON / staging table' },
    { id: 'dbt_run_models', status: 'SUCCESS', detail: 'Build staging & analytical models' },
    { id: 'dbt_test_quality', status: 'SUCCESS', detail: 'Verify uniqueness & not_null checks' },
  ];

  return (
    <div className="space-y-6">
      {/* Editable Airflow DAG Visualization */}
      <div className="rounded-xl border border-[#242C32] bg-[#080B10] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="font-mono-tech text-[11px] text-[#A8E6A0]">
            APACHE AIRFLOW // EDITABLE DAG VISUALIZATION
          </span>
          <span className="font-mono-tech text-[10px] text-[#929BA6]">
            ORCHESTRATION GRAPH
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {dagTasks.map((task, idx) => (
            <div key={task.id} className="relative flex items-center gap-2">
              <div className="w-full p-3.5 rounded-lg border border-[#242C32] bg-[#141B22]">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono-tech text-[9px] text-[#929BA6]">
                    TASK 0{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[9px] text-[#A8E6A0]">
                    <CheckCircle2 size={10} />
                    {task.status}
                  </span>
                </div>
                <p className="font-mono text-xs text-[#F4F5F2] font-medium truncate">
                  {task.id}
                </p>
                <p className="text-[11px] text-[#929BA6] mt-1">{task.detail}</p>
              </div>
              {idx < dagTasks.length - 1 && (
                <ArrowRight
                  size={14}
                  className="hidden lg:block shrink-0 text-[#A8E6A0]/70"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Editable dbt Data Lineage Visualization */}
      <div className="rounded-xl border border-[#242C32] bg-[#080B10] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="font-mono-tech text-[11px] text-[#A8E6A0]">
            DBT // EDITABLE DATA LINEAGE
          </span>
          <span className="font-mono-tech text-[10px] text-[#929BA6]">
            SOURCE → STAGING → MARTS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="p-4 rounded-lg border border-[#242C32] bg-[#111820]">
            <p className="font-mono-tech text-[10px] text-[#929BA6] mb-2">SOURCE LAYER</p>
            <div className="space-y-2 font-mono text-xs text-[#F4F5F2]">
              <div className="px-2.5 py-1.5 rounded bg-[#141B22] border border-[#242C32]">
                raw.spotify_tracks
              </div>
              <div className="px-2.5 py-1.5 rounded bg-[#141B22] border border-[#242C32]">
                raw.spotify_artists
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg border border-[#A8E6A0]/30 bg-[#141B22]">
            <p className="font-mono-tech text-[10px] text-[#A8E6A0] mb-2">
              STAGING TRANSFORMATIONS
            </p>
            <div className="space-y-2 font-mono text-xs text-[#F4F5F2]">
              <div className="px-2.5 py-1.5 rounded bg-[#080B10] border border-[#242C32]">
                stg_spotify__tracks
              </div>
              <div className="px-2.5 py-1.5 rounded bg-[#080B10] border border-[#242C32]">
                stg_spotify__artists
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg border border-[#A8E6A0]/60 bg-[#141B22]">
            <p className="font-mono-tech text-[10px] text-[#A8E6A0] mb-2">
              ANALYTICAL DATA MODELS
            </p>
            <div className="space-y-2 font-mono text-xs text-[#F4F5F2]">
              <div className="px-2.5 py-1.5 rounded bg-[#080B10] border border-[#A8E6A0]/40">
                fct_track_popularity
              </div>
              <div className="px-2.5 py-1.5 rounded bg-[#080B10] border border-[#A8E6A0]/40">
                dim_artist_metrics
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 03. AMAZON RECOMMENDATION SYSTEM — VISUAL PREVIEW
// ============================================================================

const SAMPLE_CATALOG = [
  {
    id: 'AMZ-01',
    name: 'Wireless Noise-Canceling Headphones',
    category: 'Electronics / Audio',
    rating: '4.8',
    recommendations: [
      { title: 'Portable Bluetooth DAC Amplifier', category: 'Audio Accessories', reason: 'Co-interacted item' },
      { title: 'Memory Foam Replacement Ear Pads', category: 'Accessories', reason: 'Collaborative match' },
      { title: 'Hard Shell Protective Travel Case', category: 'Cases & Storage', reason: 'Frequent bundle' },
    ],
  },
  {
    id: 'AMZ-02',
    name: 'Mechanical Tactile Keyboard',
    category: 'Computers / Peripherals',
    rating: '4.7',
    recommendations: [
      { title: 'Ergonomic Walnut Wrist Rest', category: 'Desk Setup', reason: 'Collaborative match' },
      { title: 'Braided Coiled USB-C Cable', category: 'Cables', reason: 'Co-interacted item' },
      { title: 'PBT Keycap Set (Matte Charcoal)', category: 'Components', reason: 'Similar buyer profile' },
    ],
  },
  {
    id: 'AMZ-03',
    name: 'Minimalist 4K Monitor Light Bar',
    category: 'Workspace / Lighting',
    rating: '4.9',
    recommendations: [
      { title: 'Aluminum Laptop Riser Stand', category: 'Workspace', reason: 'Co-interacted item' },
      { title: 'Wool Felt Desk Mat (Large)', category: 'Desk Setup', reason: 'Collaborative match' },
      { title: 'Thunderbolt 4 Dock Station', category: 'Connectivity', reason: 'Similar buyer profile' },
    ],
  },
];

export const AmazonRecDemo: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(SAMPLE_CATALOG[0].id);

  const filtered = SAMPLE_CATALOG.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  const activeProduct =
    SAMPLE_CATALOG.find((p) => p.id === selectedId) || SAMPLE_CATALOG[0];

  return (
    <div className="rounded-xl border border-[#242C32] bg-[#080B10] overflow-hidden">
      <div className="px-5 py-3 bg-[#111820] border-b border-[#242C32] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles size={14} className="text-[#A8E6A0]" />
          <span className="font-mono-tech text-[11px] text-[#F4F5F2]">
            WEBSITE DEMONSTRATION
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#A8E6A0]/10 border border-[#A8E6A0]/30 font-mono-tech text-[10px] text-[#A8E6A0]">
          <AlertCircle size={11} />
          VISUAL PREVIEW (ILLUSTRATIVE INTERFACE)
        </span>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#929BA6]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sample products (e.g. Headphones, Keyboard, Monitor)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#141B22] border border-[#242C32] text-xs sm:text-sm text-[#F4F5F2] placeholder:text-[#929BA6] focus:outline-none focus:border-[#A8E6A0]"
          />
        </div>

        {/* Seed Product Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(filtered.length > 0 ? filtered : SAMPLE_CATALOG).map((item) => {
            const isSelected = item.id === activeProduct.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`text-left p-4 rounded-lg border transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#A8E6A0] bg-[#A8E6A0]/10'
                    : 'border-[#242C32] bg-[#141B22] hover:border-[#929BA6]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono-tech text-[10px] text-[#A8E6A0]">
                    {item.id}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#929BA6]">
                    ★ {item.rating}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-[#F4F5F2]">
                  {item.name}
                </p>
                <p className="font-mono-tech text-[10px] text-[#929BA6] mt-1">
                  {item.category}
                </p>
              </button>
            );
          })}
        </div>

        {/* Recommended Output */}
        <div className="p-4 rounded-lg border border-[#242C32] bg-[#111820]">
          <p className="font-mono-tech text-[10px] text-[#A8E6A0] mb-3">
            RECOMMENDED PRODUCTS FOR &quot;{activeProduct.name.toUpperCase()}&quot;
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {activeProduct.recommendations.map((rec, idx) => (
              <div
                key={rec.title}
                className="p-3.5 rounded-lg border border-[#242C32] bg-[#141B22] flex flex-col justify-between gap-2"
              >
                <span className="font-mono-tech text-[10px] text-[#929BA6]">
                  RANK 0{idx + 1}
                </span>
                <p className="text-xs font-medium text-[#F4F5F2]">{rec.title}</p>
                <div className="flex items-center justify-between pt-2 border-t border-[#242C32]/60">
                  <span className="font-mono-tech text-[9px] text-[#929BA6]">
                    {rec.category}
                  </span>
                  <span className="font-mono-tech text-[9px] text-[#A8E6A0]">
                    {rec.reason}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ProjectInteractiveSection: React.FC<{
  projectId: ProjectCaseStudy['id'];
}> = ({ projectId }) => {
  if (projectId === 'text-to-sql') return <TextToSqlDemo />;
  if (projectId === 'spotify-pipeline') return <SpotifyPipelineVisuals />;
  return <AmazonRecDemo />;
};
