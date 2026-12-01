import React, { useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, Table2 } from 'lucide-react';
import type { VisualLabData } from '../types/classroom';
import { buildSearchUrl } from '../utils/classroomLogic';

interface SectionVisualLabProps {
  visualLab: VisualLabData;
}

type VisualViewTab = 'interactive' | 'text-diagram' | 'comparison';

export const SectionVisualLab: React.FC<SectionVisualLabProps> = ({ visualLab }) => {
  const [activeTab, setActiveTab] = useState<VisualViewTab>('interactive');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    visualLab.nodes[0]?.id ?? ''
  );
  const [copiedSearchIdx, setCopiedSearchIdx] = useState<number | null>(null);

  const activeNode =
    visualLab.nodes.find((n) => n.id === selectedNodeId) ?? visualLab.nodes[0];

  const handleCopyPhrase = async (phrase: string, index: number) => {
    try {
      await navigator.clipboard.writeText(phrase);
      setCopiedSearchIdx(index);
      setTimeout(() => setCopiedSearchIdx(null), 1800);
    } catch {
      setCopiedSearchIdx(index);
      setTimeout(() => setCopiedSearchIdx(null), 1800);
    }
  };

  return (
    <section
      id="section-visual"
      aria-labelledby="heading-visual"
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-slate-100 pb-6 min-w-0">
        <div className="space-y-2 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-mono text-sky-700">03</span>
            <span aria-hidden="true">·</span>
            <span>Visual Learning Lab</span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">{visualLab.diagramKind}</span>
          </div>
          <h2
            id="heading-visual"
            className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 [text-wrap:balance]"
          >
            {visualLab.title}
          </h2>
          <p className="text-sm text-slate-600">{visualLab.caption}</p>
        </div>

        {/* Interactive Segmented Tab Switcher */}
        <div
          role="tablist"
          aria-label="Visual aid view modes"
          className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-lg bg-slate-100 p-1 self-start md:self-auto max-w-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'interactive'}
            onClick={() => setActiveTab('interactive')}
            className={`rounded-md px-2.5 sm:px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'interactive'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Interactive Map
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'text-diagram'}
            onClick={() => setActiveTab('text-diagram')}
            className={`rounded-md px-2.5 sm:px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'text-diagram'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Text Flowchart
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'comparison'}
            onClick={() => setActiveTab('comparison')}
            className={`rounded-md px-2.5 sm:px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'comparison'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Comparison Chart
          </button>
        </div>
      </div>

      {/* View 1: Interactive Visual Node Map */}
      {activeTab === 'interactive' && (
        <div className="space-y-6 min-w-0">
          {visualLab.nodes.length > 0 && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 min-w-0">
              {visualLab.nodes.map((node, index) => {
                const isSelected = activeNode?.id === node.id;
                return (
                  <div key={node.id} className="flex items-stretch gap-2 min-w-0">
                    <button
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      aria-pressed={isSelected}
                      className={`flex-1 min-w-0 text-left rounded-lg border p-4 transition-colors space-y-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                        isSelected
                          ? 'border-sky-700 bg-sky-50/70'
                          : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono text-sky-700 tabular-nums">
                          0{index + 1}
                        </span>
                        <span className="font-mono text-slate-500 tabular-nums truncate">
                          {node.metricOrValue}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">
                        {node.label}
                      </p>
                      <p className="text-xs text-slate-600">{node.role}</p>
                    </button>
                    {index < visualLab.nodes.length - 1 && (
                      <div
                        className="hidden lg:flex items-center text-slate-300"
                        aria-hidden="true"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeNode && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 min-w-0">
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-medium text-sky-800">
                  Selected Stage · {activeNode.role}
                </p>
                <p className="text-base font-semibold text-slate-900">
                  {activeNode.label}
                </p>
                <p className="text-sm leading-relaxed text-slate-700 max-w-prose">
                  {activeNode.detail}
                </p>
              </div>
              <div className="rounded-md border border-slate-200 bg-white px-4 py-2.5 text-left sm:text-right shrink-0">
                <p className="text-xs text-slate-500">Key Measure</p>
                <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {activeNode.metricOrValue}
                </p>
              </div>
            </div>
          )}

          {/* Always show a compact preview of the text diagram below interactive nodes */}
          <div className="rounded-lg border border-slate-200 bg-slate-900 p-4 sm:p-5 overflow-x-auto max-w-full min-w-0">
            <p className="text-xs font-medium text-slate-300 mb-2">
              Quick Sketch Flowchart
            </p>
            <pre className="font-mono text-xs sm:text-sm leading-relaxed text-sky-100 whitespace-pre">
              {visualLab.asciiDiagram}
            </pre>
          </div>
        </div>
      )}

      {/* View 2: Full Text Flowchart / ASCII Diagram */}
      {activeTab === 'text-diagram' && (
        <div className="rounded-lg border border-slate-200 bg-slate-900 p-6 overflow-x-auto max-w-full min-w-0 space-y-3">
          <p className="text-xs font-medium text-slate-300">
            Copyable Text Diagram (great for plain-text notes)
          </p>
          <pre className="font-mono text-sm leading-relaxed text-sky-100 whitespace-pre">
            {visualLab.asciiDiagram}
          </pre>
        </div>
      )}

      {/* View 3: Side-by-Side Comparison Table */}
      {activeTab === 'comparison' && (
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {visualLab.comparisonTable.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-4 py-3 text-xs font-semibold text-slate-700"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {visualLab.comparisonTable.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50/60">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 text-sm ${
                        cIdx === 0 ? 'font-semibold text-slate-900' : 'text-slate-700'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Always-accessible Comparison Table summary if on Interactive tab? No, keep clean via tab, OR show real-world image lookup ideas below! */}
      {visualLab.realWorldImageIdeas.length > 0 && (
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Table2 className="h-4 w-4 text-sky-700" aria-hidden="true" />
            <span>Real-World Images & Charts to Look Up</span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 min-w-0">
            {visualLab.realWorldImageIdeas.map((idea, idx) => (
              <div
                key={idea.title}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between space-y-3 min-w-0"
              >
                <div className="space-y-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900">{idea.title}</p>
                  <p className="text-xs leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-700">What to look for: </span>
                    {idea.whatToLookFor}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70 min-w-0">
                  <code className="font-mono text-xs text-slate-700 truncate min-w-0 max-w-full sm:max-w-[240px]">
                    {idea.searchPhrase}
                  </code>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyPhrase(idea.searchPhrase, idx)}
                      className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      {copiedSearchIdx === idx ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-700" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy Search</span>
                        </>
                      )}
                    </button>
                    <a
                      href={buildSearchUrl('web', idea.searchPhrase)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded bg-sky-700 px-2.5 py-1 text-xs font-medium text-white hover:bg-sky-800"
                    >
                      <span>Search</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
